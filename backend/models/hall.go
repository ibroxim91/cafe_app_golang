package models

import "gorm.io/gorm"

type Hall struct {
    gorm.Model
    ExternalID *string `gorm:"unique"`
    Name       string  `gorm:"not null"`
    Places     []Place `gorm:"foreignKey:HallID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
}
