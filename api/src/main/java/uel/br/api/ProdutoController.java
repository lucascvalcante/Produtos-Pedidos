package uel.br.api;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;

import java.net.URI;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController 
@RequestMapping("/produtos") 
public class ProdutoController {
    
    private final ProdutoRepository repository;

    public ProdutoController(ProdutoRepository repository){
        this.repository = repository;
    }

    @GetMapping
    public List<Produto> listar(){
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Produto buscarID(@PathVariable Long id){
        return repository.findById(id).orElseThrow(() -> 
          new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado"));
    }

    @PostMapping
    public ResponseEntity<Produto> criarProduto(@Valid @RequestBody Produto produto){
        produto.setId(null);
        Produto salvo = repository.save(produto);
        URI location = URI.create("/produtos/" + salvo.getId());
        return ResponseEntity.created(location).body(salvo);
    }

    @PutMapping("/{id}") 
    public Produto atualizar(@Valid @PathVariable Long id, @RequestBody Produto dados){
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
        repository.deleteById(id);
    }
}
