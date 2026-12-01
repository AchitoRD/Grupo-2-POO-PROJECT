import java.util.ArrayList;
import java.util.Scanner;

public class Sistemaventas {
    private double saldoDisponible = 3000;
    private double gananciaAcumulada = 0;
    private ArrayList<Venta> registroVentas = new ArrayList<>();
    private Scanner sc = new Scanner(System.in);

    private int leerOpcion(String mensaje, int min, int max) {
        int n = 0;
        boolean ok = false;
        while (!ok) {
            System.out.print(mensaje);
            try {
                n = Integer.parseInt(sc.nextLine().trim());
                ok = n >= min && n <= max;
            } catch (NumberFormatException e) {
                ok = false;
            }
            if (!ok) {
                System.out.println("Opcion invalida");
            }
        }
        return n;
    }

    public void realizarVenta() {
        System.out.println("1. Internet celular");
        System.out.println("2. Streaming");
        int tipo = leerOpcion("Servicio: ", 1, 2);
        System.out.println("1. 8 dias");
        System.out.println("2. 15 dias");
        System.out.println("3. 1 mes");
        int dur = leerOpcion("Paquete: ", 1, 3);

        ServiciosUnipaz servicio;
        String cliente;
        if (tipo == 1) {
            Internet internet = new Internet();
            do {
                System.out.print("Numero de telefono: ");
            } while (!internet.recargar(sc.nextLine().trim()));
            servicio = internet;
            cliente = internet.getNumeroTele();
        } else {
            Streaming streaming = new Streaming();
            do {
                System.out.print("Codigo de usuario: ");
            } while (!streaming.validarUser(sc.nextLine()));
            servicio = streaming;
            cliente = streaming.consultarUser();
        }

        Paquetes paquete = servicio.crearPaquete(dur);
        double precio = paquete.consultarPrecio();
        if (saldoDisponible >= precio) {
            saldoDisponible -= precio;
            gananciaAcumulada += precio;
            Venta venta = new Venta(servicio.getNombre(), cliente, paquete);
            venta.registrarVenta();
            registroVentas.add(venta);
            System.out.println("Venta realizada exitosamente");
        } else {
            System.out.println("Saldo insuficiente para realizar la venta");
        }
    }

    public void recargarSaldo() {
        double monto = 0;
        while (monto <= 0) {
            System.out.print("Monto a recargar: ");
            try {
                monto = Double.parseDouble(sc.nextLine().trim());
            } catch (NumberFormatException e) {
                monto = 0;
            }
            if (monto <= 0) {
                System.out.println("El monto debe ser mayor a 0");
            }
        }
        saldoDisponible += monto;
    }

    public void consultarEstMoney() {
        System.out.println("Saldo disponible: $" + saldoDisponible);
        System.out.println("Ganancia acumulada: $" + gananciaAcumulada);
    }

    public void mostRegisVenta() {
        if (registroVentas.isEmpty()) {
            System.out.println("No hay ventas registradas");
        }
        for (Venta v : registroVentas) {
            v.mostrarVenta();
        }
    }

    public void iniciar() {
        int opcion;
        do {
            System.out.println();
            System.out.println("1. Realizar venta de paquete");
            System.out.println("2. Recargar saldo de ventas");
            System.out.println("3. Consultar estado financiero");
            System.out.println("4. Consultar registro de ventas");
            System.out.println("5. Salir");
            opcion = leerOpcion("Opcion: ", 1, 5);
            switch (opcion) {
                case 1: realizarVenta(); break;
                case 2: recargarSaldo(); break;
                case 3: consultarEstMoney(); break;
                case 4: mostRegisVenta(); break;
            }
        } while (opcion != 5);
    }
}
