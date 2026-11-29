package uel.br.web;

import java.util.List;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/produtos") 
public class ProdutoWebController {
    
    private final ApiClient api;

    public ProdutoWebController(ApiClient api){
        this.api = api;
    }

    @GetMapping
    public String listar(Model model){
        try{
            model.addAttribute("produtos", api.listarProdutos());
        }catch(ApiException ex){
            model.addAttribute("erro", ex.getMessage());
            model.addAttribute("produto", List.of());
        }
        return "produtos/lista";
    }
}
