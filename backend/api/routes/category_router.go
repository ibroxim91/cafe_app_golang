package routes

import (
	"cafe-app/backend/config"
	"cafe-app/backend/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetCategoriesHandler(c *gin.Context) {
	response, err := services.GetCategories(config.DB)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, response)
}
