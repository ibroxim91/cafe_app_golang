package routes

import (
	"fmt"
	"net/http"

	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"cafe-app/backend/services"

	"github.com/gin-gonic/gin"
)

func CheckCompany(c *gin.Context) {
	var company models.Company
	if err := config.DB.First(&company).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Company not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"company":          company,
		"deactivated_date": company.DeactivatedDate,
		"osmatch":          company.OsID != nil && *company.OsID == services.GetOSID(),
	})
}

func CheckSubscription(c *gin.Context) {
	var company models.Company
	if err := config.DB.First(&company).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Company not found"})
		return
	}

	subscriptionData, err := services.CheckSubscriptionData(config.DB, &company)
	fmt.Println()
	fmt.Println()
	fmt.Println()
	fmt.Println("subscriptionData ", subscriptionData)
	fmt.Println()
	fmt.Println()
	fmt.Println()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to check subscription"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"deactivated_date":  company.DeactivatedDate,
		"osmatch":           company.OsID != nil && *company.OsID == services.GetOSID(),
		"subscription_data": subscriptionData,
		"success":           subscriptionData["success"].(bool),
	})
}
