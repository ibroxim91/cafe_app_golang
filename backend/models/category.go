package models

import "gorm.io/gorm"

type Category struct {
    gorm.Model
    ExternalID      *string `gorm:"unique"`
    Name            string  `gorm:"not null"`
    Image           *string
    DefaultCategory *bool   `gorm:"default:false"`
    Description     *string
    Foods           []Food  `gorm:"foreignKey:CategoryID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
    CompanyID       *uint   // agar Company model bo‘lsa, FK sifatida qo‘shiladi
    // Company        Company `gorm:"constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"` // keyinchalik qo‘shiladi
}
