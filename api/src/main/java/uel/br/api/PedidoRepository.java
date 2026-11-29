package uel.br.api;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PedidoRepository extends JpaRepository<Pedido,Long>{
    boolean existsByProdutoId(Long produtoID);
}
    