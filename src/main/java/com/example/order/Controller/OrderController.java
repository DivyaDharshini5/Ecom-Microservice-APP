package com.example.order.Controller;

import com.example.order.order.Order;
import com.example.order.Service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
@CrossOrigin(origins = "http://localhost:4200")
@RestController
public class OrderController {
private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }
    @PostMapping("/placeorder")
    public ResponseEntity<Order> placeorder(@RequestBody Order order) throws IllegalAccessException {

        return ResponseEntity.ok(orderService.placeorder(order));
    }
    @GetMapping("/getorders/{orderId}")
    public Optional getorder (@PathVariable long orderId){
        return orderService.getorder(orderId);
    }

    @GetMapping("/")
    public String home() {
        return "Order Service is running successfully!";
    }
}
