package services

import (
	"bytes"
	"cafe-app/backend/models"
	"encoding/json"
	"errors"
	"net/http"
	"time"

	"gorm.io/gorm"
)

// LoadServerObjects – serverdan company ma'lumotlarini olish
func LoadServerObjects(username, password, osID, apiURL string) (map[string]interface{}, error) {

	payload := map[string]string{
		"login":    username,
		"password": password,
		"os_id":    osID,
	}
	body, _ := json.Marshal(payload)

	resp, err := http.Post(apiURL+"/api/company/get-company-data", "application/json", bytes.NewBuffer(body))
	if err != nil {
		return nil, errors.New("Internetga ulanishda xatolik")
	}
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusUnauthorized {
		return nil, errors.New("Login yoki parol noto'g'ri")
	}
	if resp.StatusCode != http.StatusOK {
		return nil, errors.New("Serverdan ma'lumot olishda xatolik")
	}

	var data map[string]interface{}
	if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
		return nil, errors.New("Server javobini o'qishda xatolik")
	}
	return data, nil
}

// SaveDataToDatabase – company, roles, users ni DB ga saqlash
func SaveDataToDatabase(data map[string]interface{}, db *gorm.DB) error {
	// company
	companyMap, ok := data["company"].(map[string]interface{})
	if !ok {
		return errors.New("invalid company data")
	}
	_, err := addCompanyToDatabase(companyMap, db)
	if err != nil {
		return err
	}

	// roles
	if roles, ok := data["roles"].([]interface{}); ok {
		if err := addRolesToDatabase(roles, db); err != nil {
			return err
		}
	}

	// users
	if users, ok := data["users"].([]interface{}); ok {
		if err := addUsersToDatabase(users, db /*, companyData.ID */); err != nil {
			return err
		}
	}

	return nil
}

func addCompanyToDatabase(data map[string]interface{}, db *gorm.DB) (*models.Company, error) {
	var company models.Company
	if err := db.First(&company, "id = ?", uint(data["id"].(float64))).Error; err == nil {
		return &company, nil
	}

	var deactivatedDate *time.Time
	if dateStr, ok := data["deactivated_date"].(string); ok && dateStr != "" {
		t, err := time.Parse("2006-01-02", dateStr)
		if err == nil {
			deactivatedDate = &t
		}
	}

	name := data["name"].(string)
	addr := data["address"].(string)
	phone := data["phone"].(string)
	apiKey := data["api_key"].(string)
	workType := data["work_type"].(string)
	osid := GetOSID()

	company = models.Company{
		Name:            name,
		Address:         &addr,
		Phone:           &phone,
		ApiKey:          &apiKey,
		WorkType:        &workType,
		DeactivatedDate: deactivatedDate,
		OsID:            &osid,
	}

	if err := db.Create(&company).Error; err != nil {
		return nil, err
	}
	return &company, nil
}

// addRolesToDatabase – roles qo‘shish
func addRolesToDatabase(data []interface{}, db *gorm.DB) error {
	for _, r := range data {
		roleMap := r.(map[string]interface{})
		var role models.Role
		if err := db.First(&role, roleMap["id"]).Error; err == nil {
			continue
		}
		role = models.Role{
			ID:   uint(roleMap["id"].(float64)),
			Name: roleMap["name"].(string),
		}
		if err := db.Create(&role).Error; err != nil {
			return err
		}
	}
	return nil
}

// addUsersToDatabase – users qo‘shish
func addUsersToDatabase(data []interface{}, db *gorm.DB) error {
	for _, u := range data {
		userMap := u.(map[string]interface{})
		var user models.User

		// external_id bo‘sh bo‘lishi mumkin → safe assertion
		var extID *string
		if v, ok := userMap["external_id"].(string); ok && v != "" {
			extID = &v
			// faqat external_id bo‘lsa, unique check qilamiz
			if err := db.Where("external_id = ?", v).First(&user).Error; err == nil {
				continue
			}
		}

		// boshqa fieldlar ham pointer bo‘lsa, safe assertion
		var firstName, lastName, phone *string
		if v, ok := userMap["first_name"].(string); ok && v != "" {
			firstName = &v
		}
		if v, ok := userMap["last_name"].(string); ok && v != "" {
			lastName = &v
		}
		if v, ok := userMap["phone"].(string); ok && v != "" {
			phone = &v
		}

		username := ""
		if v, ok := userMap["username"].(string); ok {
			username = v
		}

		var isActive, isAdmin *bool
		if v, ok := userMap["is_active"].(bool); ok {
			isActive = &v
		}
		if v, ok := userMap["is_admin"].(bool); ok {
			isAdmin = &v
		}

		var roleID *uint
		if v, ok := userMap["role_id"].(float64); ok {
			id := uint(v)
			roleID = &id
		}

		hashedPassword := ""
		if v, ok := userMap["hashed_password"].(string); ok {
			hashedPassword = v
		}

		newUser := models.User{
			ExternalID:     extID,
			FirstName:      firstName,
			LastName:       lastName,
			Username:       username,
			Phone:          phone,
			IsActive:       isActive,
			IsAdmin:        isAdmin,
			RoleID:         roleID,
			HashedPassword: hashedPassword,
		}

		if err := db.Create(&newUser).Error; err != nil {
			return err
		}
	}
	return nil
}
