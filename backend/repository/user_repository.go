package repository

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
)

func GetUserByID(userID uint) (*models.User, error) {
	var user models.User
	if err := config.DB.First(&user, userID).Error; err != nil {
		return nil, err
	}
	return &user, nil
}
