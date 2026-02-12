package models

import (
	"time"

	"gorm.io/gorm"
)

// FoodStatusEnum Go tarafda oddiy string enum sifatida yoziladi
type FoodStatusEnum string

const (
	FoodStatusActive    FoodStatusEnum = "active"
	FoodStatusInactive  FoodStatusEnum = "inactive"
	FoodStatusTodayNot  FoodStatusEnum = "today_not"
	FoodStatusOver      FoodStatusEnum = "over"
	FoodStatusNotActive FoodStatusEnum = "not_active"
)

type Food struct {
	gorm.Model
	ExternalID      *string `gorm:"unique"`
	Name            string  `gorm:"not null"`
	Image           *string
	DefaultFood     *bool    `gorm:"default:false"`
	Price           *int     `gorm:"default:0"`
	PriceKg         *int     `gorm:"default:0"`
	Quantity        *float64 `gorm:"default:1.1"`
	WeightType      *string  `gorm:"default:'pors'"`
	CategoryID      *uint
	Category        Category `gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
	Description     *string
	Status          FoodStatusEnum `gorm:"type:text;default:'active'"`
	StatusChangedAt *time.Time
	// Items keyin OrderItem modelini yozganimizda qo‘shiladi
}
