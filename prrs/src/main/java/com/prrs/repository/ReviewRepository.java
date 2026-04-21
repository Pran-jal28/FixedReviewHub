package com.prrs.repository;

import com.prrs.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long>
{
    List<Review> findByProduct_ProductId(Long productId);

    List<Review> findByUser_UserId(Long userId);

    List<Review> findByStatus(String status);

    List<Review> findByProduct_ProductIdAndStatus(Long productId, String status);
}