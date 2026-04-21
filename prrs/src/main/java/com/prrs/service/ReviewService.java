package com.prrs.service;

import com.prrs.repository.ProductRepository;
import com.prrs.repository.UserRepository;
import com.prrs.model.Review;
import com.prrs.model.Product;
import com.prrs.model.User;
import com.prrs.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    public Review submitReview(Review review) {

        review.setSubmittedDate(LocalDateTime.now());
        review.setStatus("Pending");

        Product product = productRepository.findById(review.getProduct().getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        User user = userRepository.findById(review.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        review.setProduct(product);
        review.setUser(user);

        return reviewRepository.save(review);
    }

    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    public List<Review> getReviewsByProduct(Long productId) {
        return reviewRepository.findByProduct_ProductIdAndStatus(productId, "Approved");
    }

    public List<Review> getReviewsByUser(Long userId) {
        return reviewRepository.findByUser_UserId(userId);
    }

    public Review approveReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        review.setStatus("Approved");
        review.setModeratedDate(LocalDateTime.now());

        Review updated = reviewRepository.save(review);

        Product product = updated.getProduct();

        List<Review> approvedReviews =
                reviewRepository.findByProduct_ProductIdAndStatus(product.getProductId(), "Approved");

        double avg = approvedReviews.stream()
                .mapToDouble(Review::getRating)
                .average()
                .orElse(0.0);

        product.setRating(avg);
        product.setTotalReviews(approvedReviews.size());

        productRepository.save(product);

        return updated;
    }

    public Review rejectReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        review.setStatus("Rejected");
        review.setModeratedDate(LocalDateTime.now());

        return reviewRepository.save(review);
    }

    public List<Review> getPendingReviews() {
        return reviewRepository.findByStatus("Pending");
    }

    public void deleteReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        reviewRepository.delete(review);
    }
}