package com.example.order.Dto;

public class InventoryResponse {
    private Long productId;

    private long qty;

    private String productName;

    private Boolean available;

    public InventoryResponse(Long productId, long qty, String productName, Boolean available) {
        this.productId = productId;
        this.qty = qty;
        this.productName = productName;
        this.available = available;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public long getQty() {
        return qty;
    }

    public void setQty(long qty) {
        this.qty = qty;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Boolean getAvailable() {
        return available;
    }

    public void setAvailable(Boolean available) {
        this.available = available;
    }

    public InventoryResponse() {
    }
}
