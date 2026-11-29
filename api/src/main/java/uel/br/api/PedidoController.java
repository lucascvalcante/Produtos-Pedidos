package uel.br.api;

import java.net.URI;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import uel.br.api.controle.EstoqueInsuficienteException;
import uel.br.api.controle.PedidoNaoEncontradoException;
import uel.br.api.controle.ProdutoNaoEncontradoException;

@RestController 
@RequestMapping("/pedidos") 
public class PedidoController {

    private final PedidoRepository pedidoRepository;
    private final ProdutoRepository produtoRepository;

    public PedidoController(PedidoRepository pedidoRepository, ProdutoRepository produtoRepository){
        this.pedidoRepository = pedidoRepository;
        this.produtoRepository = produtoRepository;
    }

    @PostMapping
    public ResponseEntity<Pedido> criar(@Valid @RequestBody PedidoRequest request){
        Produto produto = produtoRepository.findById(request.getProdutoId())
        .orElseThrow(() -> new ProdutoNaoEncontradoException(request.getProdutoId()));

        if(produto.getEstoque() < request.getQuantidade()){
            throw new EstoqueInsuficienteException(
                produto.getNome(), produto.getEstoque(), request.getQuantidade());
        }
        
        produto.setEstoque(produto.getEstoque() - request.getQuantidade());
        produtoRepository.save(produto);

        Pedido pedido = new Pedido();
        pedido.setData(LocalDateTime.now());
        pedido.setProduto(produto);
        pedido.setQuantidade(request.getQuantidade());
        Pedido salvo = pedidoRepository.save(pedido);

        URI location = URI.create("/pedidos/" + salvo.getId());
        return ResponseEntity.created(location).body(salvo);
    }

    @GetMapping
    public List<Pedido> listar(){
        return pedidoRepository.findAll();
    }

    @GetMapping("{id}")
    public Pedido buscar(@PathVariable Long id){
        return pedidoRepository.findById(id).orElseThrow(() -> new PedidoNaoEncontradoException(id));
    }

    @DeleteMapping("{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void cancelar(@PathVariable Long id){
        Pedido pedido = buscar(id);
        Produto produto = pedido.getProduto();
        produto.setEstoque(produto.getEstoque() + pedido.getQuantidade());
        produtoRepository.save(produto);
        pedidoRepository.delete(pedido);
    } 
}
