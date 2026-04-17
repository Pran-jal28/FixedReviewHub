package com.prrs.controller;

import com.prrs.model.UserPreferences;
import com.prrs.service.UserPreferencesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/preferences")
public class UserPreferencesController {

    @Autowired
    private UserPreferencesService service;


    @PostMapping
    public UserPreferences create(@RequestBody UserPreferences pref) {
        return service.save(pref);
    }


    @GetMapping
    public List<UserPreferences> getAll() {
        return service.getAll();
    }


    @GetMapping("/{id}")
    public UserPreferences getById(@PathVariable Long id) {
        return service.getById(id);
    }


    @GetMapping("/user/{userId}")
    public UserPreferences getByUserId(@PathVariable Long userId) {
        return service.getByUserId(userId);
    }


    @PutMapping("/{id}")
    public UserPreferences update(@PathVariable Long id, @RequestBody UserPreferences pref) {
        return service.update(id, pref);
    }


    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Preferences deleted successfully";
    }
}