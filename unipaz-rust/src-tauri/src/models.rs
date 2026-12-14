//! Modelos de dominio — porte en Rust de las clases Java del proyecto POO:
//!
//! | Java                | Rust                            |
//! |---------------------|---------------------------------|
//! | ServiciosUnipaz     | trait `ServicioUnipaz`          |
//! | Internet            | struct `Internet`               |
//! | Streaming           | struct `Streaming`              |
//! | Paquetes            | struct `Paquetes`               |
//! | Venta               | struct `Venta`                  |

use serde::{Deserialize, Serialize};

/// Duraciones disponibles (días) — igual que `DIAS` en ServiciosUnipaz.java.
pub const DIAS: [i64; 3] = [8, 15, 30];

/// Clase padre abstracta en Java → trait en Rust.
pub trait ServicioUnipaz {
    fn nombre(&self) -> &str;
    fn precios(&self) -> &[i64; 3];

    /// `consultarPrecio(int opcion)` (opción 1..=3)
    fn consultar_precio(&self, opcion: usize) -> i64 {
        self.precios()[opcion - 1]
    }

    /// `crearPaquete(int opcion)` → duración + precio elegidos.
    fn crear_paquete(&self, opcion: usize) -> Paquetes {
        Paquetes {
            dias_paquete: DIAS[opcion - 1],
            precio_paquete: self.consultar_precio(opcion),
        }
    }

    /// Valida y normaliza el identificador del cliente:
    /// teléfono de 10 dígitos (Internet) o código de usuario no vacío (Streaming).
    fn validar_cliente(&self, cliente: &str) -> Result<String, String>;
}

/// Internet celular — precios $120 / $210 / $330.
#[derive(Debug, Clone)]
pub struct Internet;

impl ServicioUnipaz for Internet {
    fn nombre(&self) -> &str {
        "Internet"
    }
    fn precios(&self) -> &[i64; 3] {
        &[120, 210, 330]
    }
    fn validar_cliente(&self, cliente: &str) -> Result<String, String> {
        let limpio: String = cliente.chars().filter(|c| c.is_ascii_digit()).collect();
        if limpio.len() == 10 {
            Ok(limpio)
        } else {
            Err("El número de teléfono debe tener 10 dígitos".into())
        }
    }
}

/// Streaming (Netflix) — precios $150 / $280 / $400.
#[derive(Debug, Clone)]
pub struct Streaming;

impl ServicioUnipaz for Streaming {
    fn nombre(&self) -> &str {
        "Streaming"
    }
    fn precios(&self) -> &[i64; 3] {
        &[150, 280, 400]
    }
    fn validar_cliente(&self, cliente: &str) -> Result<String, String> {
        let limpio = cliente.trim();
        if limpio.is_empty() {
            Err("Escribe el código de usuario".into())
        } else {
            Ok(limpio.to_string())
        }
    }
}

/// Fábrica de servicios según el tipo elegido en la UI.
pub fn crear_servicio(tipo: &str) -> Result<Box<dyn ServicioUnipaz + Send>, String> {
    match tipo {
        "internet" => Ok(Box::new(Internet)),
        "streaming" => Ok(Box::new(Streaming)),
        _ => Err("Servicio no válido".into()),
    }
}

/// Paquetes.java — duración y precio del paquete elegido.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Paquetes {
    pub dias_paquete: i64,
    pub precio_paquete: i64,
}

/// Venta.java — datos de cada venta realizada (serializable para la UI y el disco).
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Venta {
    pub id: u64,
    pub servicio: String,
    pub cliente: String,
    pub dias: i64,
    pub cantidad: i64,
    pub precio_unitario: i64,
    pub total: i64,
    /// Fecha/hora ISO 8601, ej. "2026-12-14T10:42:00"
    pub fecha: String,
}
