package uel.br.web;

import java.util.List;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/pedidos")
public class PedidoWebController {

    private final ApiClient api;

    public PedidoWebController(ApiClient api) {
        this.api = api;
    }

    @GetMapping
    public String listar(Model model) {
        try {
            model.addAttribute("pedidos", api.listarPedidos());
        } catch (ApiException ex) {
            model.addAttribute("erro", ex.getMessage());
            model.addAttribute("pedidos", List.of());
        }
        return "pedidos/lista";
    }
}