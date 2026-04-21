package com.prrs.config;

import com.prrs.model.Category;
import com.prrs.model.Product;
import com.prrs.repository.CategoryRepository;
import com.prrs.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner loadData(ProductRepository productRepo, CategoryRepository categoryRepo) {
        return args -> {

            if (productRepo.count() > 0) return;

            Category electronics = new Category();
            electronics.setName("Electronics");
            electronics.setDescription("Electronic items");

            Category fashion = new Category();
            fashion.setName("Fashion");
            fashion.setDescription("Clothing and accessories");

            Category home = new Category();
            home.setName("Home");
            home.setDescription("Home essentials");

            Category gaming = new Category();
            gaming.setName("Gaming");
            gaming.setDescription("Gaming products");

            categoryRepo.save(electronics);
            categoryRepo.save(fashion);
            categoryRepo.save(home);
            categoryRepo.save(gaming);

            productRepo.save(createProduct("iPhone 15", "Apple smartphone", 80000, electronics));
            productRepo.save(createProduct("Samsung S23", "Samsung phone", 75000, electronics));
            productRepo.save(createProduct("MacBook Air M2", "Apple laptop", 120000, electronics));
            productRepo.save(createProduct("Dell XPS 13", "Dell laptop", 110000, electronics));
            productRepo.save(createProduct("Sony Headphones", "Noise cancelling", 20000, electronics));

            productRepo.save(createProduct("Nike Shoes", "Running shoes", 5000, fashion));
            productRepo.save(createProduct("Adidas Sneakers", "Casual wear", 4500, fashion));
            productRepo.save(createProduct("Puma T-Shirt", "Comfort wear", 1500, fashion));
            productRepo.save(createProduct("Levi Jeans", "Denim jeans", 3000, fashion));
            productRepo.save(createProduct("Zara Jacket", "Winter jacket", 6000, fashion));

            productRepo.save(createProduct("Sofa Set", "Comfort sofa", 20000, home));
            productRepo.save(createProduct("Dining Table", "Wooden table", 15000, home));
            productRepo.save(createProduct("Bed Mattress", "Soft mattress", 10000, home));
            productRepo.save(createProduct("LED TV", "Smart TV", 40000, home));
            productRepo.save(createProduct("Microwave Oven", "Kitchen appliance", 8000, home));

            productRepo.save(createProduct("PlayStation 5", "Sony console", 50000, gaming));
            productRepo.save(createProduct("Xbox Series X", "Microsoft console", 48000, gaming));
            productRepo.save(createProduct("Gaming Chair", "Comfort chair", 12000, gaming));
            productRepo.save(createProduct("Mechanical Keyboard", "RGB keyboard", 7000, gaming));
            productRepo.save(createProduct("Gaming Mouse", "High precision", 3000, gaming));
        };
    }

    private Product createProduct(String name, String desc, double price, Category category) {
        Product p = new Product();
        p.setProductName(name);
        p.setDescription(desc);
        p.setPrice(price);
        p.setCategory(category);
        return p;
    }
}