package services

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"

	"gorm.io/gorm"
)

type FoodsResponseSchema struct {
	ID           uint    `json:"id"`
	Name         string  `json:"name"`
	Price        *int    `json:"price"`
	PriceKg      *int    `json:"price_kg"`
	Image        *string `json:"image"`
	Status       string  `json:"status"`
	CategoryID   *uint   `json:"category_id"`
	CategoryName string  `json:"category_name"`
	Description  *string `json:"description"`
	DefaultFood  *bool   `json:"default_food"`
	WeightType   *string `json:"weight_type"`
}

type FoodCreateResponseSchema struct {
	Name        string  `json:"name"`
	Price       *int    `json:"price"`
	PriceKg     *int    `json:"price_kg"`
	Image       *string `json:"image"`
	CategoryID  *uint   `json:"category_id"`
	Description *string `json:"description"`
	DefaultFood *bool   `json:"default_food"`
	Status      string  `json:"status"`
}

func GetFoodsByCompany() ([]FoodsResponseSchema, error) {
	var foods []models.Food
	if err := config.DB.Preload("Category").Find(&foods).Error; err != nil {
		return nil, err
	}

	var response []FoodsResponseSchema
	for _, food := range foods {
		response = append(response, FoodsResponseSchema{
			ID:           food.ID,
			Name:         food.Name,
			Price:        food.Price,
			PriceKg:      food.PriceKg,
			Image:        food.Image,
			Status:       string(food.Status),
			CategoryID:   food.CategoryID,
			CategoryName: food.Category.Name,
			Description:  food.Description,
			DefaultFood:  food.DefaultFood,
			WeightType:   food.WeightType,
		})
	}

	return response, nil
}

// CreateCategory - yangi category saqlash
func CreateFood(db *gorm.DB, req FoodCreateResponseSchema) (FoodsResponseSchema, error) {
	food := models.Food{
		Name:        req.Name,
		Price:       req.Price,
		PriceKg:     req.PriceKg,
		Image:       req.Image,
		CategoryID:  req.CategoryID,
		Description: req.Description,
		DefaultFood: req.DefaultFood,
		Status:      models.FoodStatusActive,
	}

	if err := db.Create(&food).Error; err != nil {
		return FoodsResponseSchema{}, err
	}

	// DTO qaytarish
	return FoodsResponseSchema{
		ID:          food.ID,
		Name:        food.Name,
		Price:       food.Price,
		PriceKg:     food.PriceKg,
		Image:       food.Image,
		CategoryID:  food.CategoryID,
		Description: food.Description,
		DefaultFood: food.DefaultFood,
		Status:      string(food.Status),
	}, nil
}

// GetFoodByID - bitta taom ma’lumotini olish
func GetFoodByID(db *gorm.DB, id uint) (FoodsResponseSchema, error) {
	var food models.Food
	if err := db.Preload("Category").First(&food, id).Error; err != nil {
		return FoodsResponseSchema{}, err
	}

	return FoodsResponseSchema{
		ID:           food.ID,
		Name:         food.Name,
		Image:        food.Image,
		Price:        food.Price,
		PriceKg:      food.PriceKg,
		Description:  food.Description,
		CategoryID:   food.CategoryID,
		CategoryName: food.Category.Name,
		Status:       string(food.Status),
	}, nil
}

func UpdateFood(db *gorm.DB, id uint, req FoodCreateResponseSchema) (FoodsResponseSchema, error) {
	var food models.Food

	// Avval mavjud yozuvni topamiz
	if err := db.First(&food, id).Error; err != nil {
		return FoodsResponseSchema{}, err
	}

	// Fieldlarni yangilaymiz
	food.Name = req.Name
	food.Price = req.Price
	food.PriceKg = req.PriceKg
	food.Image = req.Image
	food.CategoryID = req.CategoryID
	food.Description = req.Description
	food.DefaultFood = req.DefaultFood
	food.Status = models.FoodStatusActive // yoki req.Status bo‘lsa, shuni qo‘y

	// Saqlaymiz
	if err := db.Save(&food).Error; err != nil {
		return FoodsResponseSchema{}, err
	}

	// DTO qaytaramiz
	return FoodsResponseSchema{
		ID:          food.ID,
		Name:        food.Name,
		Price:       food.Price,
		PriceKg:     food.PriceKg,
		Image:       food.Image,
		CategoryID:  food.CategoryID,
		Description: food.Description,
		DefaultFood: food.DefaultFood,
		Status:      string(food.Status),
	}, nil
}

func UpdateFoodStatus(db *gorm.DB, id uint, status models.FoodStatusEnum) (FoodsResponseSchema, error) {
	var food models.Food

	// Avval mavjud yozuvni topamiz
	if err := db.First(&food, id).Error; err != nil {
		return FoodsResponseSchema{}, err
	}

	// Fieldlarni yangilaymiz
	food.Status = models.FoodStatusEnum(status)

	// Saqlaymiz
	if err := db.Save(&food).Error; err != nil {
		return FoodsResponseSchema{}, err
	}

	// DTO qaytaramiz
	return FoodsResponseSchema{
		ID:          food.ID,
		Name:        food.Name,
		Price:       food.Price,
		PriceKg:     food.PriceKg,
		Image:       food.Image,
		CategoryID:  food.CategoryID,
		Description: food.Description,
		DefaultFood: food.DefaultFood,
		Status:      string(food.Status),
	}, nil
}

func DeleteFood(db *gorm.DB, id uint) error {
	return db.Unscoped().Delete(&models.Food{}, id).Error
}
