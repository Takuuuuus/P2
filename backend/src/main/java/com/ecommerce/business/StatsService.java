package com.ecommerce.business;

import com.ecommerce.dto.StatsDTO;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

@Service
public class StatsService {

    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    public StatsService(ProductRepository productRepository, OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
    }

    public StatsDTO getStats() {
        // low stock is stock < 10
        long lowStockCount = productRepository.findAll().stream()
                .filter(p -> p.getStock() < 10)
                .count();

        // calc revenue
        double revenue = orderRepository.findAll().stream()
                .mapToDouble(o -> o.getTotalAmount())
                .sum();

        return new StatsDTO(
                productRepository.count(),
                orderRepository.count(),
                revenue,
                lowStockCount);
    }
}
