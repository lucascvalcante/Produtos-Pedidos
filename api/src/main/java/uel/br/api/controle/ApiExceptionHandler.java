package uel.br.api.controle;

import java.util.HashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice 
public class ApiExceptionHandler {
    

    //Produto não existe
    @ExceptionHandler(ProdutoNaoEncontradoException.class)
    public ProblemDetail tratarNaoEncontrado(ProdutoNaoEncontradoException ex){
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(
            HttpStatus.NOT_FOUND, ex.getMessage()); 
            problema.setTitle("Produto não encontrado(ID inválido)");
            return problema;
    } 

    //Erro em alguma validação
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail tratarValidacao(MethodArgumentNotValidException ex){
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(
            HttpStatus.BAD_REQUEST, "Um ou mais campos são inválidos");
        problema.setTitle("Dados inválidos");
        Map<String, String> erros = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(
            erro -> erros.put(erro.getField(), erro.getDefaultMessage())); //nome do campo de erro + mensagem
        problema.setProperty("erros", erros);
        return problema;
    } 

    //O corpo não pôde ser lido
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ProblemDetail tratarCorpoInvalido(HttpMessageNotReadableException ex){
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(
            HttpStatus.BAD_REQUEST, "Corpo da validação inválido.");
        problema.setTitle("Requisição malformada");
        return problema;
    }
    
    //Pedido fora de estoque
    @ExceptionHandler(EstoqueInsuficienteException.class)
    public ProblemDetail estoqueInsuficiete(EstoqueInsuficienteException ex){
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
        problema.setTitle("Estoque insuficiente");
        return problema;
    }


    //Pedido não encontrado
    @ExceptionHandler(PedidoNaoEncontradoException.class)
    public ProblemDetail pedidoNaoEncontrado(PedidoNaoEncontradoException ex){
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        problema.setTitle("Pedido não encontrado");
        return problema;
    }

    @ExceptionHandler(ProdutoEmPedidoException.class)
    public ProblemDetail produtoEmPedido(ProdutoEmPedidoException ex){
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
        problema.setTitle("Remoção não permitida");
        return problema;
    }
}
