package uel.br.web;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Supplier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.http.MediaType;

@Service 
public class ApiClient {
    
    private final RestClient restClient;

    public ApiClient(@Value("${api.url}") String apiUrl){
        this.restClient = RestClient.builder().baseUrl(apiUrl).build();
    }

    public Produto buscaProduto(Long id){
        return executar(() -> restClient.get().uri("/produtos/{id}", id).
            retrieve().body(Produto.class));
    }

    public Produto criarProduto(Produto produto){
        return executar(() -> restClient.post().uri("/produtos").
            contentType(MediaType.APPLICATION_JSON).
            body(produto).retrieve().body(Produto.class));
    }

    public Produto atualizarProduto(Long id, Produto produto) {
        return executar(() -> restClient.put().uri("/produtos/{id}", id)
            .contentType(MediaType.APPLICATION_JSON)
            .body(produto)
            .retrieve()
            .body(Produto.class));
}

    public void removerProduto(Long id) {
        executar(() -> {
            restClient.delete()
                .uri("/produtos/{id}", id)
                .retrieve()
                .toBodilessEntity();
            return null;
        });
    }

    public List<Produto> listarProdutos() {
        return executar(() -> restClient.get()
            .uri("/produtos")
            .retrieve()
            .body(new ParameterizedTypeReference<List<Produto>>() {}));
    }

    private <T> T executar(Supplier<T> chamada){
        try {
            return chamada.get();
        } catch (RestClientResponseException ex) {
            throw traduzir(ex);
        } catch (ResourceAccessException ex) {
            throw new ApiException(
                    "Não foi possível conectar à API. Verifique se ela está em execução.", new HashMap<>());
        }
    }

    @SuppressWarnings("unchecked")
    private ApiException traduzir(RestClientResponseException ex) {
        String mensagem = "A API respondeu com erro (status " + ex.getStatusCode().value() + ").";
        Map<String, String> erros = new HashMap<>();
        try {
            Map<String, Object> corpo = ex.getResponseBodyAs(Map.class);
            if (corpo != null) {
                if (corpo.get("detail") != null) {
                    mensagem = corpo.get("detail").toString();
                }
                if (corpo.get("erros") instanceof Map<?, ?> campos) {
                    campos.forEach((k, v) -> erros.put(k.toString(), String.valueOf(v)));
                }
            }
        } catch (Exception e) {
        }
        return new ApiException(mensagem, erros);
    }    

    public List<Pedido> listarPedidos() {
        return executar(() -> restClient.get()
            .uri("/pedidos")
            .retrieve()
            .body(new ParameterizedTypeReference<List<Pedido>>() {}));
}
}
