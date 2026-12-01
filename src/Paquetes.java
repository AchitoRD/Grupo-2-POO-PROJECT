public class Paquetes {
    private int diasPaquete;
    private double precioPaquete;

    public Paquetes(int diasPaquete, double precioPaquete) {
        this.diasPaquete = diasPaquete;
        this.precioPaquete = precioPaquete;
    }

    public void establecerDuracion(int dias) {
        diasPaquete = dias;
    }

    public double consultarPrecio() {
        return precioPaquete;
    }

    public int getDiasPaquete() {
        return diasPaquete;
    }
}
