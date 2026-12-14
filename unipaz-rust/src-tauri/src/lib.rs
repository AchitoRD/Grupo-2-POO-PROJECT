//! UNIPAZ — Venta de paquetes (Rust + Tauri 2).
//! Un mismo código genera: Windows `.exe` (NSIS/MSI), Linux AppImage/.deb y Android APK.
//! La lógica de negocio vive en `sistema.rs`/`models.rs`; aquí solo se expone a la UI.

mod models;
mod sistema;

use std::path::PathBuf;
use std::sync::Mutex;
use sistema::{Perfil, SistemaVentas};
use tauri::{AppHandle, Manager, State};

struct EstadoApp {
    sistema: Mutex<SistemaVentas>,
    archivo_datos: PathBuf,
}

impl EstadoApp {
    fn guardar(&self, sistema: &SistemaVentas) -> Result<(), String> {
        if let Some(dir) = self.archivo_datos.parent() {
            std::fs::create_dir_all(dir).map_err(|e| format!("No se pudo crear la carpeta de datos: {e}"))?;
        }
        let json = serde_json::to_string_pretty(sistema).map_err(|e| e.to_string())?;
        std::fs::write(&self.archivo_datos, json).map_err(|e| format!("No se pudo guardar: {e}"))
    }

    fn actualizar<T>(&self, f: impl FnOnce(&mut SistemaVentas) -> Result<T, String>) -> Result<T, String> {
        let mut sistema = self.sistema.lock().map_err(|_| "La app está ocupada, inténtalo otra vez".to_string())?;
        let resultado = f(&mut sistema)?;
        self.guardar(&sistema)?;
        Ok(resultado)
    }
}

fn cargar(app: &AppHandle) -> EstadoApp {
    let dir = app
        .path()
        .app_data_dir()
        .unwrap_or_else(|_| PathBuf::from(".unipaz-datos"));
    let archivo = dir.join("unipaz.json");
    let sistema = std::fs::read_to_string(&archivo)
        .ok()
        .and_then(|txt| serde_json::from_str(&txt).ok())
        .unwrap_or_else(|| SistemaVentas::con_datos_demo());
    let estado = EstadoApp {
        sistema: Mutex::new(sistema),
        archivo_datos: archivo,
    };
    let copia = estado.sistema.lock().unwrap().clone();
    let _ = estado.guardar(&copia); // persiste la semilla demo en el primer arranque
    estado
}

/// Snapshot completo para la UI (estado financiero + registro + perfil).
#[tauri::command]
fn estado(estado: State<'_, EstadoApp>) -> SistemaVentas {
    estado.sistema.lock().unwrap().clone()
}

#[tauri::command]
fn vender(
    estado: State<'_, EstadoApp>,
    servicio: String,
    duracion: usize,
    cantidad: i64,
    cliente: String,
) -> Result<SistemaVentas, String> {
    estado.actualizar(|s| s.realizar_venta(&servicio, duracion, cantidad, &cliente).map(|_| ()))
        .map(|_| estado.sistema.lock().unwrap().clone())
}

#[tauri::command]
fn recargar(estado: State<'_, EstadoApp>, monto: i64) -> Result<SistemaVentas, String> {
    estado
        .actualizar(|s| s.recargar_saldo(monto))
        .map(|_| estado.sistema.lock().unwrap().clone())
}

#[tauri::command]
fn guardar_perfil(
    estado: State<'_, EstadoApp>,
    nombre: String,
    notificar_venta: bool,
    avisar_saldo_bajo: bool,
) -> Result<SistemaVentas, String> {
    let nombre = nombre.trim().to_string();
    if nombre.is_empty() {
        return Err("El nombre no puede estar vacío".into());
    }
    estado
        .actualizar(|s| {
            s.perfil = Perfil {
                nombre,
                notificar_venta,
                avisar_saldo_bajo,
            };
            Ok(())
        })
        .map(|_| estado.sistema.lock().unwrap().clone())
}

/// Crea una copia JSON del estado en la carpeta de datos (`respaldos/`).
#[tauri::command]
fn crear_respaldo(estado: State<'_, EstadoApp>) -> Result<String, String> {
    let sistema = estado.sistema.lock().map_err(|_| "La app está ocupada".to_string())?;
    let dir = estado
        .archivo_datos
        .parent()
        .ok_or("No se encontró la carpeta de datos")?
        .join("respaldos");
    std::fs::create_dir_all(&dir).map_err(|e| format!("No se pudo crear la carpeta de respaldos: {e}"))?;
    let ahora = chrono::Local::now().format("%Y%m%d-%H%M%S");
    let ruta = dir.join(format!("unipaz-respaldo-{ahora}.json"));
    let json = serde_json::to_string_pretty(&*sistema).map_err(|e| e.to_string())?;
    std::fs::write(&ruta, json).map_err(|e| format!("No se pudo crear el respaldo: {e}"))?;
    Ok(ruta.display().to_string())
}

/// Vuelve a los datos demo de las imágenes de referencia (saldo $2.310, 3 ventas).
#[tauri::command]
fn restablecer(estado: State<'_, EstadoApp>) -> Result<SistemaVentas, String> {
    estado.actualizar(|s| {
        *s = SistemaVentas::con_datos_demo();
        Ok(())
    })?;
    Ok(estado.sistema.lock().unwrap().clone())
}

/// En Android/iOS el punto de entrada lo genera esta macro (la app nativa
/// carga la librería y llama a `run`); en escritorio entra por main.rs.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            app.manage(cargar(&app.handle().clone()));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            estado,
            vender,
            recargar,
            guardar_perfil,
            crear_respaldo,
            restablecer
        ])
        .run(tauri::generate_context!())
        .expect("Error al iniciar UNIPAZ");
}
