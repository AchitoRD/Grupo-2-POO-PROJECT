public abstract class ServiciosUnipaz {
    protected String nombre;
    protected int duracion;
    protected double[] precios;
    protected static final int[] DIAS = {8, 15, 30};

    public ServiciosUnipaz(String nombre, double[] precios) {
        this.nombre = nombre;
        this.precios = precios;
    }

    public double consultarPrecio(int opcion) {
        return precios[opcion - 1];
    }

    public Paquetes crearPaquete(int opcion) {
        duracion = DIAS[opcion - 1];
        return new Paquetes(duracion, consultarPrecio(opcion));
    }

    public void mostrarInfo() {
        System.out.println(nombre + ": 8 dias $" + precios[0] + ", 15 dias $" + precios[1] + ", 1 mes $" + precios[2]);
    }

    public String getNombre() {
        return nombre;
    }
}
