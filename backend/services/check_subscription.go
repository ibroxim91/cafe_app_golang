package services

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"time"

	"gorm.io/gorm"
)

type Company struct {
	ID              uint
	ApiURL          string
	ApiKey          string
	DeactivatedDate *time.Time
	WorkType        string
	ObjectsSaveDays int
	HallsLimit      int
	PlacesLimit     int
	UsersLimit      int
}

type SubscriptionResponse struct {
	DeactivatedDate string `json:"deactivated_date"`
	WorkType        string `json:"work_type"`
	ObjectsSaveDays int    `json:"objects_save_days"`
	HallsLimit      int    `json:"halls_limit"`
	PlacesLimit     int    `json:"places_limit"`
	UsersLimit      int    `json:"users_limit"`
}

func CheckSubscriptionData(db *gorm.DB, company *models.Company) (map[string]interface{}, error) {

	apiURL := config.LOAD_API_URL
	// if company != nil && company.ApiURL != "" {
	// 	apiURL = company.ApiURL
	// }

	req, err := http.NewRequest("POST", fmt.Sprintf("%s/api/company/check_subscription", apiURL), nil)
	if err != nil {
		return map[string]interface{}{"success": false, "detail": "So'rovni yaratishda xatolik"}, err
	}
	req.Header.Set("Authorization", "Bearer "+*company.ApiKey)

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Do(req)

	if err != nil {
		return map[string]interface{}{"success": false, "detail": "Internetga ulanish yo'q! Wifiga ulanib keyin urinib ko'ring!"}, err
	}
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusOK {
		var data SubscriptionResponse
		if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
			return map[string]interface{}{"success": false, "detail": "JSONni o'qishda xatolik"}, err
		}

		// Parse date
		if data.DeactivatedDate != "" {
			parsedDate, err := time.Parse("2006-01-02", data.DeactivatedDate)
			if err == nil {
				company.DeactivatedDate = &parsedDate
			}
		}

		company.WorkType = defaultString(data.WorkType, "mix")
		company.ObjectsSaveDays = defaultInt(data.ObjectsSaveDays, 180)
		company.HallsLimit = defaultInt(data.HallsLimit, 5)
		company.PlacesLimit = defaultInt(data.PlacesLimit, 25)
		company.UsersLimit = defaultInt(data.UsersLimit, 10)

		if err := db.Save(company).Error; err != nil {
			return map[string]interface{}{"success": false, "detail": "Ma'lumotni DBga yozishda xatolik"}, err
		}

		return map[string]interface{}{"success": true, "deactivated_date": company.DeactivatedDate, "detail": "Oylik a'zolik muvaffaqiyatli yangilandi!"}, nil
	}

	return map[string]interface{}{"success": false, "detail": "Oylik a'zolik yangilanmadi!"}, errors.New("bad status code")
}

func defaultString(val, def string) *string {
	if val == "" {
		return &def
	}
	return &val
}

func defaultInt(val, def int) *int {
	if val == 0 {
		return &def
	}
	return &val
}
