package com.ecommerce.dto;

public class StatsDTO {
    private long totalProducts;
    private long totalOrders;
    private double revenue;
    private long lowStockCount;

    public StatsDTO() {
    }

    public StatsDTO(long totalProducts, long totalOrders, double revenue, long lowStockCount) {
        this.totalProducts = totalProducts;
        this.totalOrders = totalOrders;
        this.revenue = revenue;
        this.lowStockCount = lowStockCount;
    }

    public long getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(long totalProducts) {
        this.totalProducts = totalProducts;
    }

    public long getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(long totalOrders) {
        this.totalOrders = totalOrders;
    }

    public double getRevenue() {
        return revenue;
    }

    public void setRevenue(double revenue) {
        this.revenue = revenue;
    }

    public long getLowStockCount() {
        return lowStockCount;
    }

    public void setLowStockCount(long lowStockCount) {
        this.lowStockCount = lowStockCount;
    }
}
