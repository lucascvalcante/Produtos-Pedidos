package uel.br.api.controle;

public class ProdutoEmPedidoException extends RuntimeException {

    public ProdutoEmPedidoException(Long id) {
        super("O produto de id " + id + " não pode ser removido porque existe em pedidos");
    }
}