package com.prrs.DTO;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ReviewDTO {

    private Long reviewId;

    private Long productId;
    private String productName;

    private Long userId;
    private String userName;

    private int rating;
    private String reviewText;

    private String status;

    private LocalDateTime submittedDate;
}