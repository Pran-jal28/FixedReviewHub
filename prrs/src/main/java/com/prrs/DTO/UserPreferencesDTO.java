package com.prrs.DTO;

import lombok.Data;

@Data
public class UserPreferencesDTO {

    private Long id;

    private Long userId;
    private Long categoryId;

    private String preferredBrand;
}