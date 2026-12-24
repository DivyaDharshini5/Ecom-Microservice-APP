package com.example.order.Service;

import com.example.order.Dto.InventoryResponse;
import com.example.order.order.Order;
import com.example.order.Repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final RestClient restClient;

    public OrderService(OrderRepository orderRepository, RestClient restClient) {
        this.orderRepository = orderRepository;
        this.restClient = restClient;
    }

    public Order placeorder(Order order) {

        if (order.getProductId() == null || order.getQty() <= 0) {
            throw new IllegalArgumentException("Invalid Product ID or Quantity");
        }

        InventoryResponse inventory =
                restClient.get()
                        .uri("/getbyid/{productId}", order.getProductId())
                        .retrieve()
                        .body(InventoryResponse.class);

        //if product id is 1 then restclient calls get api to get inventory details from inventory service
        //inventoryservice responds with(for eg:) laptop details

        if (inventory != null
                && Boolean.TRUE.equals(inventory.getAvailable())
                && inventory.getQty() >= order.getQty()) {

            order.setOrderStatus("Order Placed");

        } else {

            order.setOrderStatus("Rejected Order");
        }

        return orderRepository.save(order);//order is saved
    }


    public Optional getorder(long orderId) {
        return orderRepository.findById(orderId);
    }
}