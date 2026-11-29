package uel.br.api.controle;

public class PedidoNaoEncontradoException extends RuntimeException {

    public PedidoNaoEncontradoException(Long id) {
        super("Não existe pedido com id " + id);
    }
}