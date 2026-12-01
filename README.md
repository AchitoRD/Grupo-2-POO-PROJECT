<p align="center">
  <img src="https://api.iconify.design/solar/sim-card-bold-duotone.svg?color=%233b82f6" width="120" height="120" alt="UNIPAZ"/>
</p>

<h1 align="center">UNIPAZ — Venta de Paquetes</h1>

<p align="center">
  <b>Internet celular de Comcel y streaming de Netflix, en un solo sistema.</b><br/>
  Aplicación de consola en <b>Java</b> con <b>Programación Orientada a Objetos (POO)</b>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17%2B-2563eb?style=for-the-badge&logo=openjdk&logoColor=white&labelColor=0f1a33" alt="Java"/>
  <img src="https://img.shields.io/badge/POO-encapsulamiento%20%C2%B7%20herencia%20%C2%B7%20polimorfismo-3b82f6?style=for-the-badge&labelColor=0f1a33" alt="POO"/>
  <img src="https://img.shields.io/badge/Interfaz-consola-1d4ed8?style=for-the-badge&logo=gnometerminal&logoColor=white&labelColor=0f1a33" alt="Consola"/>
  <img src="https://img.shields.io/badge/Trabajo-Grupo%202-60a5fa?style=for-the-badge&labelColor=0f1a33" alt="Grupo 2"/>
</p>

<p align="center">
  <a href="#-descripción">Descripción</a> ·
  <a href="#-funcionalidades">Funcionalidades</a> ·
  <a href="#-precios">Precios</a> ·
  <a href="#-diagrama">Diagrama</a> ·
  <a href="#-ejecutar">Ejecutar</a> ·
  <a href="#-integrantes">Integrantes</a>
</p>

---

## <img src="https://api.iconify.design/solar/document-text-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Descripción

La empresa norteamericana **UNIPAZ**, que ofrece servicios de **internet celular de Comcel** y **streaming de Netflix**, necesita una aplicación para gestionar la venta de paquetes de estos servicios.

El sistema controla el **saldo disponible para ventas** (inicia en **$3000**) y calcula la **ganancia acumulada** (inicia en **$0**). Muestra un menú que se repite hasta que el usuario decide salir.

<br/>

## <img src="https://api.iconify.design/solar/list-check-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Funcionalidades

<table>
  <tr>
    <td width="20%" valign="top" align="center">
      <img src="https://api.iconify.design/solar/cart-large-2-bold-duotone.svg?color=%2360a5fa" width="48" height="48" alt=""/>
      <h3>1. Vender</h3>
      <p>Elige servicio y paquete, ingresa el dato del cliente y registra la venta.</p>
    </td>
    <td width="20%" valign="top" align="center">
      <img src="https://api.iconify.design/solar/wallet-money-bold-duotone.svg?color=%2360a5fa" width="48" height="48" alt=""/>
      <h3>2. Recargar</h3>
      <p>Suma saldo para ventas. El monto debe ser mayor a 0.</p>
    </td>
    <td width="20%" valign="top" align="center">
      <img src="https://api.iconify.design/solar/chart-2-bold-duotone.svg?color=%2360a5fa" width="48" height="48" alt=""/>
      <h3>3. Estado financiero</h3>
      <p>Muestra el saldo disponible y la ganancia acumulada.</p>
    </td>
    <td width="20%" valign="top" align="center">
      <img src="https://api.iconify.design/solar/clipboard-list-bold-duotone.svg?color=%2360a5fa" width="48" height="48" alt=""/>
      <h3>4. Registro</h3>
      <p>Lista todas las ventas realizadas.</p>
    </td>
    <td width="20%" valign="top" align="center">
      <img src="https://api.iconify.design/solar/logout-2-bold-duotone.svg?color=%2360a5fa" width="48" height="48" alt=""/>
      <h3>5. Salir</h3>
      <p>Finaliza el programa.</p>
    </td>
  </tr>
</table>

### 🛒 Realizar venta de paquete

1. Seleccionar el **servicio**: `1. Internet celular` o `2. Streaming`.
2. Seleccionar el **paquete**: `1. 8 días`, `2. 15 días` o `3. 1 mes`.
3. Ingresar el dato del cliente:
   - **Internet celular** → número de teléfono a recargar.
   - **Streaming** → código de usuario.
4. El sistema verifica el saldo:

| Situación | Resultado |
|---|---|
| Saldo **suficiente** | Resta el valor del paquete al saldo, lo suma a la ganancia acumulada y muestra **"Venta realizada exitosamente"** |
| Saldo **insuficiente** | Muestra **"Saldo insuficiente para realizar la venta"** y no registra nada |

> [!NOTE]
> El menú se repite y en cada iteración se ingresan los datos de la venta, hasta que el usuario elija **Salir**.

<br/>

## <img src="https://api.iconify.design/solar/tag-price-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Precios

| Servicio | 8 días | 15 días | 1 mes |
|---|:-:|:-:|:-:|
| 📱 **Internet celular** | $120 | $210 | $330 |
| 🎬 **Streaming** | $150 | $280 | $400 |

<br/>

## <img src="https://api.iconify.design/solar/diagram-up-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Diagrama

El diagrama del proyecto está en la carpeta [`/diagrama`](./diagrama). Aquí va el flujo general del menú:

```mermaid
flowchart TD
    A([Inicio]) --> B[/Mostrar menú/]
    B --> C{Opción}
    C -->|1| D[Elegir servicio y paquete]
    D --> E[Ingresar teléfono o código de usuario]
    E --> F{¿Saldo suficiente?}
    F -->|Sí| G[Restar saldo, sumar ganancia, registrar venta]
    F -->|No| H[Saldo insuficiente]
    C -->|2| I[Ingresar monto mayor a 0 y sumar al saldo]
    C -->|3| J[Mostrar saldo y ganancia]
    C -->|4| K[Mostrar registro de ventas]
    C -->|5| L([Salir])
    G --> B
    H --> B
    I --> B
    J --> B
    K --> B
    style A fill:#1e3a8a,stroke:#3b82f6,color:#fff
    style L fill:#93c5fd,stroke:#dbeafe,color:#0f1a33
```

<br/>

## <img src="https://api.iconify.design/solar/folder-with-files-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Estructura del repositorio

```text
.
├── diagrama/        # Diagrama del sistema
├── src/             # Código fuente en Java
└── README.md
```

<br/>

## <img src="https://api.iconify.design/solar/play-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Ejecutar

Necesitas tener instalado el **JDK 17 o superior**.

```bash
# Compilar
javac -d out src/*.java

# Ejecutar (cambia Main por el nombre de tu clase principal)
java -cp out Main
```

> [!TIP]
> También puedes abrir la carpeta del proyecto en **IntelliJ IDEA**, **NetBeans** o **VS Code** y ejecutar la clase principal.

<br/>

## <img src="https://api.iconify.design/solar/users-group-two-rounded-bold-duotone.svg?color=%233b82f6" width="28" height="28" align="absmiddle" alt=""/> Integrantes

**Grupo 2**

| # | Integrante |
|:-:|---|
| 1 | Ennmanuel Achito Gamboa |
| 2 | Freimar David Valencia |
| 3 | Víctor Manuel Sinisterra Zamora |
| 4 | Isac Amir Caicedo Yesquen |
| 5 | Hector Harbey |
| 6 | Yaneisy Moya Negria |

---

<p align="center">
  <img src="https://api.iconify.design/solar/sim-card-bold-duotone.svg?color=%233b82f6" width="32" height="32" alt=""/><br/>
  <b>Hecho con 💙 por el Grupo 2</b><br/>
  <sub>Trabajo de clase — Programación Orientada a Objetos en Java</sub>
</p>
