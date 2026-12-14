<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6d/Escudo_unipacifico.jpg" width="140" alt="Escudo Unipacífico"/>
</p>

<h1 align="center">UNIPAZ — Venta de Paquetes</h1>

<p align="center">
  <b>Programa para vender paquetes de internet celular (Comcel) y streaming (Netflix).</b><br/>
  Hecho en Java con Programación Orientada a Objetos — y ahora también en <b>Rust</b> con instalables para Windows, Linux y Android.
</p>

---

## <img src="https://api.iconify.design/solar/rocket-2-bold-duotone.svg?color=%234b32f5" width="26" height="26" align="absmiddle" alt=""/> App en Rust (Tauri) — `.exe` · AppImage · APK

La versión Rust (`unipaz-rust/`) es la misma app con la interfaz mejorada a partir del prototipo visual: mismo saldo inicial ($3000), mismos precios y las mismas reglas de venta, pero con dashboard, gráfico de ventas, buscador, respaldo JSON y datos que se guardan solos en cada dispositivo. Un solo código genera los tres instalables:

| Tu sistema | Descarga (en [Releases](https://github.com/AchitoRD/Grupo-2-POO-PROJECT/releases)) | Archivo |
|---|---|---|
| 🪟 Windows | Instalador `.exe` (NSIS) y `.msi` | `UNIPAZ_1.0.0_x64-setup.exe` |
| 🐧 Linux | AppImage (y paquete `.deb`) | `UNIPAZ_1.0.0_amd64.AppImage` |
| 🤖 Android | APK instalable en el teléfono | `UNIPAZ-1.0.0-android.apk` |

> Los instalables los compila automáticamente GitHub Actions (`.github/workflows/build.yml`) en cada push a `main` y se publican en la **Release `v1.0.0`**. La versión Java original (`src/`) sigue intacta abajo.

<p align="center">
  <img src="docs/screenshots/01-inicio-escritorio.png" width="47%" alt="UNIPAZ en escritorio: saldo, ganancia y últimas ventas"/>
  <img src="docs/screenshots/02-vender-escritorio.png" width="47%" alt="UNIPAZ: vender un paquete"/>
</p>
<p align="center">
  <img src="docs/screenshots/07-inicio-movil.jpg" width="24%" alt="UNIPAZ en Android: inicio"/>
  <img src="docs/screenshots/08-vender-movil.jpg" width="24%" alt="UNIPAZ en Android: vender"/>
  <img src="docs/screenshots/04-ventas-escritorio.png" width="47%" alt="UNIPAZ: registro de ventas"/>
</p>

**Lo nuevo en la versión visual:** saldo con animación y aviso de saldo bajo · ganancia, ventas de hoy y ticket promedio · gráfico de ventas por duración (8 días / 15 días / 1 mes) · venta con resumen en vivo (total, saldo después de la venta, bloqueo si no alcanza) y validación de teléfono/código · recarga con montos rápidos · historial con buscador y filtro por servicio · respaldo JSON y datos en este dispositivo · perfil editable con el equipo Grupo 2. Modo claro/oscuro según el sistema.

---

## <img src="https://api.iconify.design/solar/document-text-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> ¿De qué trata?

La empresa UNIPAZ necesita un programa para vender paquetes. Empieza con **$3000 de saldo** y **$0 de ganancia**. El menú se repite hasta que el usuario decida salir.

## <img src="https://api.iconify.design/solar/list-check-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> Menú

| | Opción | ¿Qué hace? |
|:-:|---|---|
| <img src="https://api.iconify.design/solar/cart-large-2-bold-duotone.svg?color=%2360a5fa" width="24" alt=""/> | **1. Vender paquete** | Escoges el servicio y el paquete, pones el teléfono (internet) o el código de usuario (streaming). Si alcanza el saldo, se hace la venta; si no, avisa que el saldo es insuficiente |
| <img src="https://api.iconify.design/solar/wallet-money-bold-duotone.svg?color=%2360a5fa" width="24" alt=""/> | **2. Recargar saldo** | Le sumas plata al saldo (tiene que ser mayor a 0) |
| <img src="https://api.iconify.design/solar/chart-2-bold-duotone.svg?color=%2360a5fa" width="24" alt=""/> | **3. Estado financiero** | Muestra el saldo y la ganancia |
| <img src="https://api.iconify.design/solar/clipboard-list-bold-duotone.svg?color=%2360a5fa" width="24" alt=""/> | **4. Registro de ventas** | Muestra todas las ventas que se han hecho |
| <img src="https://api.iconify.design/solar/logout-2-bold-duotone.svg?color=%2360a5fa" width="24" alt=""/> | **5. Salir** | Cierra el programa |

## <img src="https://api.iconify.design/solar/tag-price-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> Precios

| Servicio | 8 días | 15 días | 1 mes |
|---|:-:|:-:|:-:|
| Internet | $120 | $210 | $330 |
| Streaming | $150 | $280 | $400 |

## <img src="https://api.iconify.design/solar/folder-with-files-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> Qué hay en el repositorio

```
Grupo-2-POO-PROJECT/
├── docs/
│   ├── Grupo_2_software_de_venta_de_paquetes.dia   Diagrama de clases (Dia)
│   └── screenshots/            Capturas de la app Rust (escritorio y móvil)
├── src/                        Versión Java (consola)
│   ├── Main.java               Punto de entrada
│   ├── Sistemaventas.java      Menú, saldo, ganancia y registro de ventas
│   ├── ServiciosUnipaz.java    Clase padre (abstracta) de los servicios
│   ├── Internet.java           Hereda de ServiciosUnipaz
│   ├── Streaming.java          Hereda de ServiciosUnipaz
│   ├── Paquetes.java           Duración y precio del paquete
│   └── Venta.java              Datos de cada venta realizada
├── unipaz-rust/                Versión Rust + Tauri (.exe / AppImage / APK)
│   ├── ui/                     Interfaz: Inicio · Vender · Recargar · Ventas · Datos · Perfil
│   └── src-tauri/src/          models.rs (Servicios/Paquetes/Venta) · sistema.rs (SistemaVentas) · lib.rs (comandos)
├── .github/workflows/
│   └── build.yml               Compila .exe + AppImage + APK y publica la Release
├── .gitignore
└── README.md
```

## <img src="https://api.iconify.design/solar/play-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> Cómo usarlo

Abre el proyecto en NetBeans o IntelliJ (carpeta `src`) y ejecuta `Main`.

Por consola:

```bash
javac -d out src/*.java
java -cp out Main
```

### Versión Rust (Windows / Linux / Android)

Necesitas Rust (rustup) y Node 18+. Linux: `webkit2gtk-4.1`, `gtk3`, `libsoup3`, `librsvg`, `patchelf`.

```bash
cd unipaz-rust
npm ci
npm run dev            # abrir la app en tu escritorio
npm run build          # instalables de tu sistema (.AppImage/.deb o .exe/.msi)
npm run android:build  # APK (requiere JDK 17 + Android SDK 35 + NDK 27)
```

Ojo: también puedes previsualizar la interfaz abriendo `unipaz-rust/ui/index.html` en el navegador (guarda en `localStorage`). Detalles completos en [`unipaz-rust/README.md`](unipaz-rust/README.md).

## <img src="https://api.iconify.design/solar/users-group-two-rounded-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> Integrantes — Grupo 2

- Ennmanuel Achito Gamboa
- Freimar David Valencia
- Víctor Manuel Sinisterra Zamora
- Isac Amir Caicedo Yesquen
- Hector Harbey
- Yaneisy Moya Negria

---

<p align="center"><sub>Trabajo de clase — Programación Orientada a Objetos</sub></p>
