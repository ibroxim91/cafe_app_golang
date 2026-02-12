package models

import "gorm.io/gorm"

type Place struct {
	gorm.Model
	ExternalID     *string  `gorm:"unique"`
	Name           string   `gorm:"not null"`
	Qty            int      `gorm:"default:0"`
	HallID         uint     `gorm:"not null"`
	Hall           Hall     `gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
	PlacePrice     *float64 `gorm:"default:0.0"`
	PlacePriceType *string  `gorm:"default:'percentage'"`
	Orders         []Order  `json:"orders" gorm:"foreignKey:PlaceID"`
	// Orders keyin Order modelini yozganimizda qo‘shiladi
}
