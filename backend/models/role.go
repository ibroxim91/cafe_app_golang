package models

import (
    "gorm.io/gorm"
)

type Role struct {
    ID    uint   `gorm:"primaryKey"`
    Name  string `gorm:"unique;not null"`
    Users []User `gorm:"foreignKey:RoleID"`
}

// Create method (similar to async create in Python)
func (r *Role) Create(db *gorm.DB, name string) (*Role, error) {
    role := &Role{Name: name}
    if err := db.Create(role).Error; err != nil {
        return nil, err
    }
    return role, nil
}
