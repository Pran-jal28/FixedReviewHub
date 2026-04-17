package com.prrs.service;
import com.prrs.model.Product;
import com.prrs.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.prrs.model.Category;
import com.prrs.repository.CategoryRepository;


import java.util.List;

@Service
public class ProductService
{
    @Autowired
    private CategoryRepository categoryRepository;
    @Autowired
    private ProductRepository productRepository;

    public Product addProduct(Product product)
    {
        Long categoryId = product.getCategory().getCategoryId();

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        product.setCategory(category);

        return productRepository.save(product);
        //return productRepository.save(product);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }
    public Product updateProduct(Long id, Product updatedProduct) {

        Product existing = getProductById(id);

        existing.setProductName(updatedProduct.getProductName());
        existing.setDescription(updatedProduct.getDescription());
        existing.setPrice(updatedProduct.getPrice());
        existing.setCategory(updatedProduct.getCategory());

        return productRepository.save(existing);
    }
    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }
    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategory_CategoryId(categoryId);
    }
    public List<Product> getProductsSortedByRating() {
        return productRepository.findAll(); // temporary
    }
    public List<Product> getTopRatedProducts() {
        return productRepository.findTopRatedProducts();
    }
    public List<Product> getTopRatedByCategory(Long categoryId) {
        return productRepository.findTopRatedByCategory(categoryId);
    }

}
