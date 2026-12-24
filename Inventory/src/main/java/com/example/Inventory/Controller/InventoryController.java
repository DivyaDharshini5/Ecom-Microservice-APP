package com.example.Inventory.Controller;

import com.example.Inventory.Inventory.Inventory;
import com.example.Inventory.InventoryService.InventoryService;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
@CrossOrigin(origins = "http://localhost:4200")
@RestController
public class InventoryController {
    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @PostMapping("/add")
    public <ResponseEntity> Inventory Addproduct (@RequestBody Inventory product){
        product.setAvailable(product.getQty() > 0);
        return inventoryService.Addproduct(product);
    }
    @GetMapping("/getbyid/{id}")
    public Optional<Inventory> getbyid(@PathVariable long id){
        return inventoryService.getbyid(id);
    }

}
