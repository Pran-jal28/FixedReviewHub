package com.prrs.service;

import com.prrs.model.UserPreferences;
import com.prrs.repository.UserPreferencesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.prrs.repository.CategoryRepository;
import com.prrs.repository.UserRepository;
import com.prrs.model.Category;
import com.prrs.model.User;

import java.util.List;

@Service
public class UserPreferencesService {

    @Autowired
    private UserPreferencesRepository repository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private UserRepository userRepository;


    public UserPreferences save(UserPreferences pref) {

        Long userId = pref.getUser().getUserId();
        Long categoryId = pref.getPreferredCategory().getCategoryId();

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        pref.setUser(user);
        pref.setPreferredCategory(category);

        return repository.save(pref);
    }

    public List<UserPreferences> getAll() {
        return repository.findAll();
    }


    public UserPreferences getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Preferences not found"));
    }


    public UserPreferences getByUserId(Long userId) {
        return repository.findByUser_UserId(userId)
                .orElseThrow(() -> new RuntimeException("Preferences not found for user"));
    }


    public UserPreferences update(Long id, UserPreferences updated) {
        UserPreferences existing = getById(id);

        existing.setPreferredBrand(updated.getPreferredBrand());
        existing.setPreferredCategory(updated.getPreferredCategory());
        existing.setUser(updated.getUser());

        return repository.save(existing);
    }


    public void delete(Long id) {
        repository.deleteById(id);
    }
}