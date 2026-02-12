package models

type User struct {
	ID              uint    `gorm:"primaryKey"`
	FirstName       *string
	LastName        *string
	Username        string  `gorm:"unique;not null"`
	RoleID          *uint
	Phone           *string `gorm:"index"`
	HashedPassword  string
	TelegramID      *string `gorm:"unique"`
	IsActive        *bool   `gorm:"default:false"`
	IsAdmin         *bool   `gorm:"default:false"`
	ExternalID      *string `gorm:"unique"`
	Role            *Role `gorm:"constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"`
	WaiterSumma     *float64
	WaiterSummaType *string
	// Orders va WaiterOrders keyin Order modelini yozganimizda qo‘shiladi
}
