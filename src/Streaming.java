public class Streaming extends ServiciosUnipaz {
    private String codigoUsuario;

    public Streaming() {
        super("Streaming", new double[]{150, 280, 400});
    }

    public boolean validarUser(String codigo) {
        if (codigo.trim().isEmpty()) {
            return false;
        }
        codigoUsuario = codigo.trim();
        return true;
    }

    public String consultarUser() {
        return codigoUsuario;
    }
}
