//! SistemaVentas.java en Rust: saldo, ganancia, ventas, recargas y perfil.
//! Se persiste en `unipaz.json` dentro de la carpeta de datos de la app
//! (AppImage, .exe y APK usan cada uno su carpeta del sistema).

use crate::models::{crear_servicio, Venta};
use chrono::{Duration, Local};
use serde::{Deserialize, Serialize};

pub const SALDO_INICIAL: i64 = 3000;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Perfil {
    pub nombre: String,
    pub notificar_venta: bool,
    pub avisar_saldo_bajo: bool,
}

impl Default for Perfil {
    fn default() -> Self {
        Self {
            nombre: "Ennmanuel Achito".into(),
            notificar_venta: true,
            avisar_saldo_bajo: true,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Recarga {
    pub monto: i64,
    pub fecha: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SistemaVentas {
    pub saldo: i64,
    pub ganancia: i64,
    pub ventas: Vec<Venta>,
    pub recargas: Vec<Recarga>,
    pub perfil: Perfil,
    #[serde(default)]
    pub siguiente_id: u64,
}

fn ahora_iso(offset_minutos: i64) -> String {
    (Local::now() + Duration::minutes(offset_minutos))
        .format("%Y-%m-%dT%H:%M:%S")
        .to_string()
}

impl Default for SistemaVentas {
    /// Arranque en blanco, igual que Sistemaventas.java: saldo 3000, ganancia 0.
    fn default() -> Self {
        Self {
            saldo: SALDO_INICIAL,
            ganancia: 0,
            ventas: Vec::new(),
            recargas: Vec::new(),
            perfil: Perfil::default(),
            siguiente_id: 1,
        }
    }
}

impl SistemaVentas {
    /// Datos demo de la primera vez (las 3 ventas del prototipo visual),
    /// para que el dashboard se vea como en las imágenes de referencia.
    pub fn con_datos_demo() -> Self {
        let mut s = SistemaVentas::default();
        let demo: [(&str, &str, usize, i64, i64, i64); 3] = [
            // (servicio, cliente, opción, cantidad, minutos_atrás, precio)
            ("Internet", "3104567890", 2, 1, 0, 210),
            ("Streaming", "user_amir", 1, 1, 87, 150),
            ("Internet", "3209876543", 3, 1, 159, 330),
        ];
        for (servicio, cliente, opcion, cantidad, minutos, precio) in demo {
            let svc = crear_servicio(&servicio.to_lowercase()).unwrap();
            let paquete = svc.crear_paquete(opcion);
            let total = precio * cantidad;
            s.saldo -= total;
            s.ganancia += total;
            s.registrar(Venta {
                id: s.siguiente_id,
                servicio: servicio.to_string(),
                cliente: cliente.to_string(),
                dias: paquete.dias_paquete,
                cantidad,
                precio_unitario: paquete.precio_paquete,
                total,
                fecha: ahora_iso(-minutos),
            });
        }
        s
    }

    fn registrar(&mut self, venta: Venta) {
        self.ventas.push(venta);
        self.siguiente_id += 1;
    }

    /// `realizarVenta()` — si alcanza el saldo, descuenta el total,
    /// suma la ganancia y guarda la venta en el registro.
    pub fn realizar_venta(
        &mut self,
        tipo: &str,
        opcion_duracion: usize,
        cantidad: i64,
        cliente: &str,
    ) -> Result<Venta, String> {
        if !(1..=3).contains(&opcion_duracion) {
            return Err("Elige una duración válida (8 días, 15 días o 1 mes)".into());
        }
        if !(1..=100).contains(&cantidad) {
            return Err("La cantidad debe estar entre 1 y 100".into());
        }
        let servicio = crear_servicio(tipo)?;
        let cliente_ok = servicio.validar_cliente(cliente)?;
        let paquete = servicio.crear_paquete(opcion_duracion);
        let total = paquete.precio_paquete * cantidad;

        if self.saldo < total {
            return Err("Saldo insuficiente para realizar la venta. Recarga o baja la cantidad.".into());
        }

        self.saldo -= total;
        self.ganancia += total;
        let venta = Venta {
            id: self.siguiente_id,
            servicio: servicio.nombre().to_string(),
            cliente: cliente_ok,
            dias: paquete.dias_paquete,
            cantidad,
            precio_unitario: paquete.precio_paquete,
            total,
            fecha: ahora_iso(0),
        };
        self.registrar(venta.clone());
        Ok(venta)
    }

    /// `recargarSaldo()` — el monto tiene que ser mayor a 0.
    pub fn recargar_saldo(&mut self, monto: i64) -> Result<(), String> {
        if monto <= 0 {
            return Err("El monto debe ser mayor a 0".into());
        }
        self.saldo += monto;
        self.recargas.push(Recarga {
            monto,
            fecha: ahora_iso(0),
        });
        Ok(())
    }

}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn saldo_inicial_y_venta() {
        let mut s = SistemaVentas::default();
        assert_eq!((s.saldo, s.ganancia), (3000, 0));
        let v = s.realizar_venta("internet", 2, 1, "3104567890").unwrap();
        assert_eq!(v.total, 210);
        assert_eq!((s.saldo, s.ganancia), (2790, 210));
    }

    #[test]
    fn sin_saldo_no_vende() {
        let mut s = SistemaVentas::default();
        assert!(s.realizar_venta("streaming", 3, 10, "user_amir").is_err());
        assert_eq!(s.ventas.len(), 0);
    }

    #[test]
    fn telefono_invalido() {
        let mut s = SistemaVentas::default();
        assert!(s.realizar_venta("internet", 1, 1, "12345").is_err());
        assert!(s.recargar_saldo(0).is_err());
    }
}
