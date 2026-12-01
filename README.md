<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6d/Escudo_unipacifico.jpg" width="140" alt="Escudo Unipacífico"/>
</p>

<h1 align="center">UNIPAZ — Venta de Paquetes</h1>

<p align="center">
  <b>Programa para vender paquetes de internet celular (Comcel) y streaming (Netflix).</b><br/>
  Hecho en Java con Programación Orientada a Objetos.
</p>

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
│   └── Grupo_2_software_de_venta_de_paquetes.dia   Diagrama de clases (Dia)
├── src/
│   ├── Main.java               Punto de entrada
│   ├── Sistemaventas.java      Menú, saldo, ganancia y registro de ventas
│   ├── ServiciosUnipaz.java    Clase padre (abstracta) de los servicios
│   ├── Internet.java           Hereda de ServiciosUnipaz
│   ├── Streaming.java          Hereda de ServiciosUnipaz
│   ├── Paquetes.java           Duración y precio del paquete
│   └── Venta.java              Datos de cada venta realizada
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

## <img src="https://api.iconify.design/solar/users-group-two-rounded-bold-duotone.svg?color=%233b82f6" width="26" height="26" align="absmiddle" alt=""/> Integrantes — Grupo 2

- Ennmanuel Achito Gamboa
- Freimar David Valencia
- Víctor Manuel Sinisterra Zamora
- Isac Amir Caicedo Yesquen
- Hector Harbey
- Yaneisy Moya Negria

---

<p align="center"><sub>Trabajo de clase — Programación Orientada a Objetos</sub></p>
