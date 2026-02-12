package models

import (
	"time"

	"gorm.io/gorm"
)

type Company struct {
	gorm.Model
	Name            string  `gorm:"not null"`
	OsID            *string `gorm:"column:os_id"`
	Description     *string
	Address         *string
	Email           *string
	Logo            *string
	Phone           *string
	IsActive        *bool `gorm:"default:false"`
	ActivationKey   *string
	WaiterSumma     *float64
	WaiterSummaType *string
	ApiKey          *string
	WorkType        *string `gorm:"default:'mix'"` // mix, offline
	DeactivatedDate *time.Time
	ObjectsSaveDays *int `gorm:"default:180"`
	HallsLimit      *int `gorm:"default:5"`
	PlacesLimit     *int `gorm:"default:25"`
	UsersLimit      *int `gorm:"default:10"`
}
