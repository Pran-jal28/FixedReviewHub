package com.prrs.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import com.prrs.model.Product;
import com.prrs.model.User;

@Entity
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reviewId;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private int rating;
    private String reviewText;

    private LocalDateTime submittedDate;
    private LocalDateTime moderatedDate;

    private Long moderatedBy;

    private String status; // Pending, Approved, Rejected

    // Getters & Setters
    public Long getReviewId() { return reviewId; }
    public void setReviewId(Long reviewId) { this.reviewId = reviewId; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }



    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public String getReviewText() { return reviewText; }
    public void setReviewText(String reviewText) { this.reviewText = reviewText; }

    public LocalDateTime getSubmittedDate() { return submittedDate; }
    public void setSubmittedDate(LocalDateTime submittedDate) { this.submittedDate = submittedDate; }

    public LocalDateTime getModeratedDate() { return moderatedDate; }
    public void setModeratedDate(LocalDateTime moderatedDate) { this.moderatedDate = moderatedDate; }

    public Long getModeratedBy() { return moderatedBy; }
    public void setModeratedBy(Long moderatedBy) { this.moderatedBy = moderatedBy; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}