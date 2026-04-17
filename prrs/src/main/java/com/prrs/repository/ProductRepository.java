package com.prrs.repository;
import com.prrs.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import org.springframework.data.jpa.repository.Query;

public interface ProductRepository extends JpaRepository<Product, Long>
{
    List<Product> findByCategory_CategoryId(Long categoryId);
    @Query("SELECT p FROM Product p ORDER BY p.rating DESC")
    List<Product> findTopRatedProducts();
    @Query("SELECT p FROM Product p WHERE p.category.categoryId = :categoryId ORDER BY p.rating DESC")
    List<Product> findTopRatedByCategory(Long categoryId);
}
