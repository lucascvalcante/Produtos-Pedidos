package uel.br.api;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
import uel.br.api.controle.ProdutoEmPedidoException;
import uel.br.api.controle.ProdutoNaoEncontradoException;

import java.net.URI;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController 
@RequestMapping("/produtos") 
public class ProdutoController {
    
    private final ProdutoRepository repository;
    private final PedidoRepository pedidoRepository;

    public ProdutoController(ProdutoRepository repository, PedidoRepository pedidoRepository){
        this.repository = repository;
        this.pedidoRepository = pedidoRepository;
    }

    @GetMapping
    public List<Produto> listar(){
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Produto buscarID(@PathVariable Long id){
        return repository.findById(id).orElseThrow(() -> 
          new ProdutoNaoEncontradoException(id));
    }

    @PostMapping
    public ResponseEntity<Produto> criarProduto(@Valid @RequestBody Produto produto){
        produto.setId(null);
        Produto salvo = repository.save(produto);
        URI location = URI.create("/produtos/" + salvo.getId());
        return ResponseEntity.created(location).body(salvo);
    }

    @PutMapping("/{id}") 
    public Produto atualizar(@PathVariable Long id, @Valid @RequestBody Produto dados){
        Produto existe = buscarID(id);
        existe.setNome(dados.getNome());
        existe.setPreco(dados.getPreco());
        existe.setDescricao(dados.getDescricao());
        existe.setEstoque(dados.getEstoque());
        return repository.save(existe);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT) 
    public void deletar(@PathVariable Long id){
        buscarID(id);
        
        if(pedidoRepository.existsByProdutoId(id)){
            throw new ProdutoEmPedidoException(id);
        }
        repository.deleteById(id);
    }
}
