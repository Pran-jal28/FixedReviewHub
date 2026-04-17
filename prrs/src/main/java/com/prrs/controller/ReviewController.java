package com.prrs.controller;
import java.util.List;
import com.prrs.model.Review;
import com.prrs.service.ReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping
    public List<Review> getAllReviews() {
        return reviewService.getAllReviews();
    }
    @GetMapping("/product/{productId}")
    public List<Review> getReviewsByProduct(@PathVariable Long productId) {
        return reviewService.getReviewsByProduct(productId);
    }
    @GetMapping("/user/{userId}")
    public List<Review> getReviewsByUser(@PathVariable Long userId) {
        return reviewService.getReviewsByUser(userId);
    }

    @PostMapping
    public Review addReview(@RequestBody Review review) {
        return reviewService.submitReview(review);
    }

    @PutMapping("/{id}/approve")
    public Review approveReview(@PathVariable Long id) {
        return reviewService.approveReview(id);
    }

    @PutMapping("/{id}/reject")
    public Review rejectReview(@PathVariable Long id) {
        return reviewService.rejectReview(id);
    }

    @GetMapping("/pending")
    public List<Review> getPendingReviews() {
        return reviewService.getPendingReviews();
    }
    @DeleteMapping("/{id}")
    public String deleteReview(@PathVariable Long id) {
        reviewService.deleteReview(id);
        return "Review deleted successfully";
    }
}