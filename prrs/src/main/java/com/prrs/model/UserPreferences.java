package com.prrs.model;

import jakarta.persistence.*;
import com.prrs.model.Category;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "user_id")
    private com.prrs.model.User user;


    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category preferredCategory;

    private String preferredBrand;
}