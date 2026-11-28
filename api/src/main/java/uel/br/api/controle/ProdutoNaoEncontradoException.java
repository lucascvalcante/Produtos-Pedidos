package uel.br.api.controle;

public class ProdutoNaoEncontradoException extends RuntimeException {   
   
    public ProdutoNaoEncontradoException(Long id){
        super("Não existe produto com o id: " + id);
    }
}
