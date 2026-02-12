package routes

import (
	"log"
	"net/http"
	"time"

	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"cafe-app/backend/services"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type UserResponse struct {
	FirstName       string     `json:"first_name"`
	LastName        string     `json:"last_name"`
	Role            string     `json:"role"`
	Company         string     `json:"company"`
	CompanyID       uint       `json:"company_id"`
	DeactivatedDate *time.Time `json:"deactivated_date"`
}

// LoginHandler – foydalanuvchi login qiladi
func LoginHandler(c *gin.Context) {
	var company models.Company
	if err := config.DB.First(&company).Error; err != nil {
		// Company topilmadi → serverdan ma'lumotlarni olishga harakat qilamiz
		var req struct {
			Username string `json:"username"`
			Password string `json:"password"`
		}
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
			return
		}

		// OSID olish
		osID := services.GetOSID()
		apiURL := config.LOAD_API_URL

		// Serverga so‘rov yuborish
		data, err := services.LoadServerObjects(req.Username, req.Password, osID, apiURL)
		if err != nil {
			log.Println(apiURL)
			log.Println(err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		// Ma'lumotlarni DB ga saqlash
		if err := services.SaveDataToDatabase(data, config.DB); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{"success": true, "detail": "Company ma'lumotlari serverdan yuklandi"})
		return
	}

	// Agar Company mavjud bo‘lsa → oddiy login
	var req struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	token, err := services.Login(req.Username, req.Password)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"access_token": token, "token_type": "bearer"})
}

func GetUserData(c *gin.Context) {
	db := c.MustGet("db").(*gorm.DB)
	userID := c.MustGet("userID").(uint)

	// User faqat Role bilan preload qilinadi
	var user models.User
	if err := db.Preload("Role").
		Where("id = ?", userID).
		First(&user).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	// Company alohida query orqali olinadi (bog‘lanmagan bo‘lsa ham)
	var company models.Company
	if err := db.First(&company).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Company not found"})
		return
	}

	resp := UserResponse{
		FirstName:       safeString(user.FirstName),
		LastName:        safeString(user.LastName),
		Role:            user.Role.Name,
		Company:         company.Name,
		CompanyID:       company.ID,
		DeactivatedDate: company.DeactivatedDate,
	}

	c.JSON(http.StatusOK, resp)
}

// helper: nil pointerlarni stringga aylantirish
func safeString(s *string) string {
	if s != nil {
		return *s
	}
	return ""
}
