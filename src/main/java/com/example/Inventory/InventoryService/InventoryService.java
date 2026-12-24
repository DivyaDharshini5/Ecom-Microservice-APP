package com.example.Inventory.InventoryService;

import com.example.Inventory.Inventory.Inventory;
import com.example.Inventory.Repository.InventoryRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class InventoryService {
 private final InventoryRepository inventoryRepository;

    public InventoryService(InventoryRepository inventoryRepository) {
        this.inventoryRepository = inventoryRepository;
    }

    public Inventory Addproduct(Inventory product) {
       return inventoryRepository.save(product);
    }

    public Optional<Inventory> getbyid(long id) {
        return inventoryRepository.findById(id);
    }
}
