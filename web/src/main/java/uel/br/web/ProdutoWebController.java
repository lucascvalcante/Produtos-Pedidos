package uel.br.web;

import java.util.List;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.Map;

@Controller
@RequestMapping("/produtos")
public class ProdutoWebController {

    private final ApiClient api;

    public ProdutoWebController(ApiClient api) {
        this.api = api;
    }

    @GetMapping
    public String listar(Model model) {
        try {
            model.addAttribute("produtos", api.listarProdutos());
        } catch (ApiException ex) {
            model.addAttribute("erro", ex.getMessage());
            model.addAttribute("produtos", List.of());
        }
        return "produtos/lista";
    }

    @GetMapping("/novo")
    public String novo(Model model) {
        model.addAttribute("produto", new Produto());
        model.addAttribute("acao", "/produtos");
        model.addAttribute("titulo", "Novo produto");
        return "produtos/form";
    }

    @PostMapping 
    public String criar(@ModelAttribute Produto produto, BindingResult binding,
                        Model model, RedirectAttributes redirect) {
        if (binding.hasErrors()) {
            return formComErro(model, "/produtos", "Novo produto",
                    "Algum campo foi preenchido em formato inválido.", null);
        }
        try {
            api.criarProduto(produto);
            redirect.addFlashAttribute("sucesso", "Produto cadastrado com sucesso.");
            return "redirect:/produtos";
        } catch (ApiException ex) {
            return formComErro(model, "/produtos", "Novo produto", ex.getMessage(), ex.getErros());
        }
    }

    @GetMapping("/{id}/editar")
    public String editar(@PathVariable Long id, Model model, RedirectAttributes redirect) {
        try {
            model.addAttribute("produto", api.buscaProduto(id));
            model.addAttribute("acao", "/produtos/" + id);
            model.addAttribute("titulo", "Editar produto");
            return "produtos/form";
        } catch (ApiException ex) {
            redirect.addFlashAttribute("erro", ex.getMessage());
            return "redirect:/produtos";
        }
    }

    @PostMapping("/{id}")
    public String atualizar(@PathVariable Long id, @ModelAttribute Produto produto,
                            BindingResult binding, Model model, RedirectAttributes redirect) {
        produto.setId(id);
        if (binding.hasErrors()) {
            return formComErro(model, "/produtos/" + id, "Editar produto",
                    "Algum campo foi preenchido em formato inválido.", null);
        }
        try {
            api.atualizarProduto(id, produto);
            redirect.addFlashAttribute("sucesso", "Produto atualizado com sucesso.");
            return "redirect:/produtos";
        } catch (ApiException ex) {
            return formComErro(model, "/produtos/" + id, "Editar produto", ex.getMessage(), ex.getErros());
        }
    }

    @PostMapping("/{id}/remover")
    public String remover(@PathVariable Long id, RedirectAttributes redirect) {
        try {
            api.removerProduto(id);
            redirect.addFlashAttribute("sucesso", "Produto removido com sucesso.");
        } catch (ApiException ex) {
            redirect.addFlashAttribute("erro", ex.getMessage());
        }
        return "redirect:/produtos";
    }

    private String formComErro(Model model, String acao, String titulo,
                               String erro, Map<String, String> erros) {
        model.addAttribute("acao", acao);
        model.addAttribute("titulo", titulo);
        model.addAttribute("erro", erro);
        model.addAttribute("erros", erros == null ? Map.of() : erros);
        return "produtos/form";
    }
}