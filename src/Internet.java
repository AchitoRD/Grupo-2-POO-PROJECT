public class Internet extends ServiciosUnipaz {
    private String numeroTele;

    public Internet() {
        super("Internet celular", new double[]{120, 210, 330});
    }

    public boolean recargar(String numero) {
        if (numero.matches("\\d{10}")) {
            numeroTele = numero;
            return true;
        }
        return false;
    }

    public String getNumeroTele() {
        return numeroTele;
    }
}
