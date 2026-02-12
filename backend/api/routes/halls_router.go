package routes

import (
	"cafe-app/backend/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetHallsHandler(c *gin.Context) {
	response, err := services.GetHallsByCompany()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, response)
}
