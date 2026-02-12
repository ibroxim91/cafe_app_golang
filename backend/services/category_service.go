package services

import (
	"cafe-app/backend/models"

	"gorm.io/gorm"
)

// Food qisqa response
type FoodShortResponse struct {
	ID    uint    `json:"id"`
	Name  string  `json:"name"`
	Image *string `json:"image"`
	Price *int    `json:"price"`
}

// Category response
type CategoryResponse struct {
	ID              uint                `json:"id"`
	Name            string              `json:"name"`
	Image           *string             `json:"image"` // agar icon field bo‘lsa
	Description     *string             `json:"description"`
	DefaultCategory *bool               `json:"default_category"`
	Foods           []FoodShortResponse `json:"foods"`
}

// CategoryCreateRequest - yangi category yaratish uchun DTO
type CategoryCreateRequest struct {
	Name string `json:"name"`
}

// CategoryUpdateRequest - category yangilash uchun DTO
type CategoryUpdateRequest struct {
	Name *string `json:"name"`
}

func GetCategories(db *gorm.DB) ([]CategoryResponse, error) {
	var categories []models.Category

	err := db.Preload("Foods").Order("id desc").Find(&categories).Error
	if err != nil {
		return nil, err
	}

	var responses []CategoryResponse
	for _, cat := range categories {
		var foods []FoodShortResponse
		for _, f := range cat.Foods {
			foods = append(foods, FoodShortResponse{
				ID:    f.ID,
				Name:  f.Name,
				Image: f.Image,
				Price: f.Price,
			})
		}

		responses = append(responses, CategoryResponse{
			ID:              cat.ID,
			Name:            cat.Name,
			Image:           cat.Image,
			Description:     cat.Description,
			DefaultCategory: cat.DefaultCategory,
			Foods:           foods,
		})
	}

	return responses, nil
}

// CreateCategory - yangi category saqlash
func CreateCategory(db *gorm.DB, req CategoryCreateRequest) (CategoryResponse, error) {
	category := models.Category{
		Name: req.Name,
	}

	if err := db.Create(&category).Error; err != nil {
		return CategoryResponse{}, err
	}

	// DTO qaytarish
	return CategoryResponse{
		ID:              category.ID,
		Name:            category.Name,
		Image:           category.Image,
		Description:     category.Description,
		DefaultCategory: category.DefaultCategory,
		Foods:           []FoodShortResponse{},
	}, nil
}

// UpdateCategory - mavjud category yangilash
func UpdateCategory(db *gorm.DB, id uint, req CategoryUpdateRequest) (CategoryResponse, error) {
	var category models.Category
	if err := db.First(&category, id).Error; err != nil {
		return CategoryResponse{}, err
	}

	// Fieldlarni yangilash
	if req.Name != nil {
		category.Name = *req.Name
	}

	if err := db.Save(&category).Error; err != nil {
		return CategoryResponse{}, err
	}

	return CategoryResponse{
		ID:              category.ID,
		Name:            category.Name,
		Image:           category.Image,
		Description:     category.Description,
		DefaultCategory: category.DefaultCategory,
		Foods:           []FoodShortResponse{},
	}, nil
}

// DeleteCategory - category o‘chirish
func DeleteCategory(db *gorm.DB, id uint) error {
	return db.Unscoped().Delete(&models.Category{}, id).Error
}
