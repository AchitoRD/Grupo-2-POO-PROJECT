import java.time.LocalDateTime;

public class Venta {
    private String identificaCliente;
    private String fecha;
    private double precio;
    private Paquetes paquete;
    private String servicio;

    public Venta(String servicio, String identificaCliente, Paquetes paquete) {
        this.servicio = servicio;
        this.identificaCliente = identificaCliente;
        this.paquete = paquete;
    }

    public void registrarVenta() {
        fecha = LocalDateTime.now().withNano(0).toString().replace("T", " ");
        precio = paquete.consultarPrecio();
    }

    public void mostrarVenta() {
        System.out.println(fecha + " | " + servicio + " | " + identificaCliente + " | "
                + paquete.getDiasPaquete() + " dias | $" + precio);
    }
}
