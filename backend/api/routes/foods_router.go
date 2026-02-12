package routes

import (
	"cafe-app/backend/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetFoodsHandler(c *gin.Context) {
	response, err := services.GetFoodsByCompany()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, response)
}
