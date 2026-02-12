package services

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"

	"gorm.io/gorm"
)

type PersonalResponse struct {
	ID              uint     `json:"id"`
	FirstName       *string  `json:"first_name"`
	LastName        *string  `json:"last_name"`
	Role            *string  `json:"role"`
	RoleID          uint     `json:"role_id"`
	Phone           *string  `json:"phone"`
	Username        *string  `json:"username"`
	Password        *string  `json:"password"`
	IsActive        *bool    `json:"is_active"`
	WaiterSumma     *float64 `json:"waiter_summa"`
	WaiterSummaType *string  `json:"waiter_summa_type"`
}

type PersonalCreateRequest struct {
	FirstName *string `json:"first_name"`
	LastName  *string `json:"last_name"`
	Username  *string `json:"username"`
	RoleID    uint    `json:"role_id"`
	Phone     *string `json:"phone"`
	Password  *string `json:"password"`
	IsActive  *bool   `json:"is_active"`
	
}

type RoleResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
}

func GetPersonalByCompany() ([]PersonalResponse, error) {
	var personal []models.User
	if err := config.DB.Preload("Role").Find(&personal).Error; err != nil {
		return nil, err
	}

	var response []PersonalResponse
	for _, user := range personal {

		var roleName *string
		var roleID uint
		if user.Role != nil {
			roleName = &user.Role.Name
		}
		if user.RoleID != nil {
			roleID = *user.RoleID
		}

		response = append(response, PersonalResponse{
			ID:              user.ID,
			FirstName:       user.FirstName,
			LastName:        user.LastName,
			Role:            roleName,
			RoleID:          roleID,
			Phone:           user.Phone,
			Username:        &user.Username,
			IsActive:        user.IsActive,
			WaiterSumma:     user.WaiterSumma,
			WaiterSummaType: user.WaiterSummaType,
		})

	}

	return response, nil
}

func GetRoles() ([]RoleResponse, error) {
	var roles []models.Role
	if err := config.DB.Find(&roles).Error; err != nil {
		return nil, err
	}

	var response []RoleResponse
	for _, role := range roles {
		response = append(response, RoleResponse{
			ID:   role.ID,
			Name: role.Name,
		})
	}

	return response, nil
}

func CreatePersonal(db *gorm.DB, personal PersonalCreateRequest) (PersonalResponse, error) {
    // pointerlarni ochib olish uchun yordamchi funksiya
    derefString := func(s *string) string {
        if s == nil {
            return ""
        }
        return *s
    }
	active := true

    user := models.User{
        FirstName:      personal.FirstName,
        LastName:       personal.LastName,
        Username:       derefString(personal.Username),   // string bo‘lishi kerak
        RoleID:         &personal.RoleID,                 // *uint bo‘lishi kerak
        Phone:          personal.Phone,
        HashedPassword: derefString(personal.Password),   // string bo‘lishi kerak
		IsActive:       &active,
    }

    if err := db.Create(&user).Error; err != nil {
        return PersonalResponse{}, err
    }

    var roleName *string
    if user.Role != nil {
        roleName = &user.Role.Name
    }

    var roleID uint
    if user.RoleID != nil {
        roleID = *user.RoleID
    }

    return PersonalResponse{
        ID:              user.ID,
        FirstName:       user.FirstName,
        LastName:        user.LastName,
        Role:            roleName,
        RoleID:          roleID,
        Phone:           user.Phone,
        Username:        &user.Username,
        Password:        &user.HashedPassword,
        IsActive:        user.IsActive,
        WaiterSumma:     user.WaiterSumma,
        WaiterSummaType: user.WaiterSummaType,
    }, nil
}


func UpdatePersonal(db *gorm.DB, id uint, personal PersonalCreateRequest) (PersonalResponse, error) {
    var user models.User
    if err := db.First(&user, id).Error; err != nil {
        return PersonalResponse{}, err
    }

    // pointerlarni ochib olish uchun yordamchi funksiya
    derefString := func(s *string) string {
        if s == nil {
            return ""
        }
        return *s
    }

    user.FirstName = personal.FirstName
    user.LastName = personal.LastName
    user.Username = derefString(personal.Username)
    user.RoleID = &personal.RoleID
    user.Phone = personal.Phone
    user.HashedPassword = derefString(personal.Password)
    user.IsActive = personal.IsActive


    if err := db.Save(&user).Error; err != nil {
        return PersonalResponse{}, err
    }

    var roleName *string
    if user.Role != nil {
        roleName = &user.Role.Name
    }

    var roleID uint
    if user.RoleID != nil {
        roleID = *user.RoleID
    }

    return PersonalResponse{
        ID:              user.ID,
        FirstName:       user.FirstName,
        LastName:        user.LastName,
        Role:            roleName,
        RoleID:          roleID,
        Phone:           user.Phone,
        Username:        &user.Username,
        Password:        &user.HashedPassword,
        IsActive:        user.IsActive,
        WaiterSumma:     user.WaiterSumma,
        WaiterSummaType: user.WaiterSummaType,
    }, nil
}


func DeletePersonal(db *gorm.DB, id uint) error {
    return db.Unscoped().Delete(&models.User{}, id).Error
}
