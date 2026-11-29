package uel.br.api.controle;

public class EstoqueInsuficienteException extends RuntimeException {
    public EstoqueInsuficienteException(String produto, Integer disponivel, Integer pedido){
        super("Estoque insuficiente para "+ produto + " disponível: "+ disponivel + " solicitado: "+ pedido);
    }
}
