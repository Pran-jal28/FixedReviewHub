package com.prrs.DTO;

import lombok.Data;

@Data
public class ProductDTO {

    private Long productId;
    private String productName;
    private String description;
    private double price;

    private Double rating;
    private Integer totalReviews;

    private Long categoryId;
    private String categoryName;
}