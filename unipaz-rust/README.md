# UNIPAZ en Rust — Windows `.exe` · Linux AppImage · Android APK

La misma app del proyecto Java (`../src/`), re-hecha en **Rust + Tauri 2** con la
interfaz mejorada a partir del prototipo `unipaz-app.html`. Un solo código
compila para los tres sistemas; los instalables se publican en la
[**Release**](../../releases) del repositorio (y como artefactos en cada corrida
de Actions, ver `../.github/workflows/build.yml`).

| Plataforma | Instalable | Cómo se genera |
|---|---|---|
| Windows | `UNIPAZ_1.0.0_x64-setup.exe` (+ `.msi`) | `npm run build:windows` |
| Linux | `UNIPAZ_1.0.0_amd64.AppImage` (+ `.deb`) | `npm run build:appimage` |
| Android | `UNIPAZ-1.0.0-android.apk` (instalable) | `npm run android:build` |

## Estructura (el POO de Java, en Rust)

```
unipaz-rust/
├── ui/                         Interfaz (HTML/CSS/JS, sin build)
│   ├── index.html              Vistas: Inicio · Vender · Recargar · Ventas · Datos · Perfil
│   └── assets/                 styles.css + app.js
└── src-tauri/
    ├── Cargo.toml              tauri 2, serde, chrono
    ├── tauri.conf.json         Título, ventana e instalables (appimage/deb/nsis/msi)
    ├── capabilities/           Permisos (core:default)
    ├── icons/                  icon.svg + iconos generados (png/ico/icns/android/ios)
    └── src/
        ├── main.rs             → Main.java
        ├── lib.rs              Comandos Tauri + persistencia en unipaz.json
        ├── sistema.rs          → Sistemaventas.java (saldo, ganancia, ventas, recargas, perfil)
        └── models.rs           → ServiciosUnipaz (trait), Internet, Streaming, Paquetes, Venta
```

La lógica es la misma del programa Java: arranca con **$3000 de saldo** y **$0 de
ganancia**; vender descuenta el precio del saldo y lo suma a la ganancia; si no
alcanza, avisa «Saldo insuficiente». Precios: Internet $120/$210/$330 ·
Streaming $150/$280/$400 (8 días / 15 días / 1 mes). Al primer arranque se cargan
las 3 ventas de demo del prototipo (saldo $2.310) para que se vea como en las
imágenes de referencia; en **Datos → Restablecer** vuelves a ese estado.

Los datos se guardan solos tras cada movimiento en `unipaz.json` (carpeta de
datos de la app de cada sistema) y **Datos → Crear respaldo** exporta una copia
JSON. En el navegador (sin Tauri) la misma interfaz usa `localStorage`, lo que
permite previsualizarla abriendo `ui/index.html`.

## Compilar en tu máquina

Requisitos: Rust (rustup), Node 18+, y según la plataforma:

- **Linux (AppImage):** `webkit2gtk-4.1`, `gtk3`, `libsoup3`, `librsvg`, `patchelf`
  (en Arch: `webkit2gtk-4.1 gtk3 libsoup3 librsvg patchelf`; en Debian/Ubuntu:
  `libwebkit2gtk-4.1-dev libgtk-3-dev libsoup-3.0-dev librsvg2-dev patchelf`).
- **Windows (.exe):** compílalo en Windows (o deja que lo haga el workflow de
  Actions en `windows-latest`): `npm ci && npm run build:windows`.
- **Android (APK):** JDK 17 + Android SDK 35 + NDK 27 —
  `npm ci && npm run android:init && npm run android:build`
  (o deja que lo haga Actions: genera `gen/android` si falta).

```bash
cd unipaz-rust
npm ci
npm run dev          # ventana de escritorio en caliente (sirve ui/ en :1420)
npm run build        # todos los instalables de tu sistema
cargo test --manifest-path src-tauri/Cargo.toml   # pruebas de la lógica (saldo, ventas, validaciones)
```
