package services

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"fmt"
	"time"
)

type CompanyService struct {
	ID              uint       `json:"id"`
	Name            string     `json:"name"`
	Email           string     `json:"email"`
	Phone           string     `json:"phone"`
	Address         string     `json:"address"`
	Description     string     `json:"description"`
	OsMatch         *bool      `json:"os_match"`
	DeactivatedDate *time.Time `json:"deactivated_date"`
	WaiterSumma     *float64   `json:"waiter_summa"`
	WaiterSummaType *string    `json:"waiter_summa_type"`
}

type CompanyUpdateService struct {
	Name        string `json:"name"`
	Address     string `json:"address"`
	Email       string `json:"email"`
	Phone       string `json:"phone"`
	Description string `json:"description"`
}

func GetCompany() (CompanyService, error) {
	var company models.Company
	if err := config.DB.First(&company).Error; err != nil {
		return CompanyService{}, err
	}
	osMatch := false
	if company.OsID != nil {
		osMatch = *company.OsID == GetOSID() // ✅ shu paketdagi funksiya
	}
	return CompanyService{
		ID:              company.ID,
		Name:            company.Name,
		Email:           *company.Email,
		Phone:           *company.Phone,
		Address:         *company.Address,
		Description:     *company.Description,
		OsMatch:         &osMatch,
		DeactivatedDate: company.DeactivatedDate,
		WaiterSumma:     company.WaiterSumma,
		WaiterSummaType: company.WaiterSummaType,
	}, nil
}

type WaiterSalaryService struct {
	WaiterID   uint     `json:"WaiterID"`
	Amount     *float64 `json:"amount"`
	AmountType string   `json:"amountType"`
}

type WaiterGlobalSalaryService struct {
	Amount     *float64 `json:"waiter_summa"`
	AmountType string   `json:"waiter_summa_type"`
}

type WaiterSalaryResponse struct {
	Ok bool `json:"ok"`
}

func SetWaiterSalary(waiterData WaiterSalaryService) (WaiterSalaryResponse, error) {
	var user models.User

	fmt.Println(waiterData)

	// waiterId orqali userni topamiz
	if err := config.DB.First(&user, waiterData.WaiterID).Error; err != nil {
		return WaiterSalaryResponse{Ok: false}, err
	}

	// Agar amountType "default" bo‘lsa → NULL qilamiz
	if waiterData.AmountType == "default" {
		user.WaiterSumma = nil
		user.WaiterSummaType = nil
	} else {
		user.WaiterSumma = waiterData.Amount
		user.WaiterSummaType = &waiterData.AmountType
	}

	// DB ga saqlash
	if err := config.DB.Save(&user).Error; err != nil {
		return WaiterSalaryResponse{Ok: false}, err
	}

	return WaiterSalaryResponse{Ok: true}, nil
}

func SetGlobalWaiterSumma(waiterData WaiterGlobalSalaryService) (WaiterSalaryResponse, error) {
	var company models.Company

	fmt.Println(waiterData)

	// waiterId orqali userni topamiz
	if err := config.DB.First(&company).Error; err != nil {
		return WaiterSalaryResponse{Ok: false}, err
	}

	// Agar amountType "default" bo‘lsa → NULL qilamiz
	if waiterData.AmountType == "default" {
		company.WaiterSumma = nil
		company.WaiterSummaType = nil
	} else {
		company.WaiterSumma = waiterData.Amount
		company.WaiterSummaType = &waiterData.AmountType
	}

	// DB ga saqlash
	if err := config.DB.Save(&company).Error; err != nil {
		return WaiterSalaryResponse{Ok: false}, err
	}

	return WaiterSalaryResponse{Ok: true}, nil
}

func UpdateCompany(formData CompanyUpdateService) (CompanyService, error) {
	var company models.Company
	if err := config.DB.First(&company).Error; err != nil {
		return CompanyService{}, err
	}
	fmt.Println()
	fmt.Println(formData)
	fmt.Println()
	company.Name = formData.Name
	company.Address = &formData.Address
	company.Email = &formData.Email
	company.Phone = &formData.Phone
	company.Description = &formData.Description

	if err := config.DB.Save(&company).Error; err != nil {
		return CompanyService{}, err
	}

	osMatch := false
	if company.OsID != nil {
		osMatch = *company.OsID == GetOSID() // ✅ shu paketdagi funksiya
	}
	return CompanyService{
		ID:              company.ID,
		Name:            company.Name,
		OsMatch:         &osMatch,
		Email:           *company.Email,
		Phone:           *company.Phone,
		Address:         *company.Address,
		Description:     *company.Description,
		DeactivatedDate: company.DeactivatedDate,
		WaiterSumma:     company.WaiterSumma,
		WaiterSummaType: company.WaiterSummaType,
	}, nil

}
