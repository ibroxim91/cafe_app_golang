package middlewares

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"cafe-app/backend/services"
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

var EXCLUDED_PATHS = []string{"/login", "/api/check", "/api/check-subscription", "/error", "/block", "/auth/access"}

func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		if c.Request.Method == "OPTIONS" {
			// c.Next()
			fmt.Println("OPTIONS")
			c.AbortWithStatus(http.StatusOK)
			return
		}
		path := c.Request.URL.Path

		// if strings.HasPrefix(path, "/api") {
		// 	c.Next()
		// 	return
		// }

		// excluded pathlar
		for _, p := range EXCLUDED_PATHS {
			if len(path) >= len(p) && path[:len(p)] == p {
				c.Next()
				return
			}
		}

		// userni olish
		user, _ := services.GetCurrentUserFromToken(c)
		if user != nil {
			var endSubscriptionAlert interface{} = nil
			var endSubscriptionDays interface{} = 0

			// Bazadan bitta Company olish
			var company models.Company
			if err := config.DB.First(&company).Error; err != nil {
				c.JSON(http.StatusUnauthorized, gin.H{
					"error": "Company not found, please login",
				})
				c.Abort()
				return
			}

			if company.DeactivatedDate != nil {
				// OSID tekshirish
				if company.OsID != nil && services.GetOSID() != *company.OsID {
					c.JSON(http.StatusForbidden, gin.H{
						"error": "OSID mismatch",
						"code":  1,
					})
					c.Abort()
					return
				}

				// subscription muddati tugagan
				if time.Now().After(*company.DeactivatedDate) {
					c.JSON(http.StatusForbidden, gin.H{
						"error": "Subscription expired",
						"code":  0,
					})
					c.Abort()
					return
				}

			}

			// contextga user va flaglarni qo‘yish
			c.Set("user", user)
			c.Set("userID", user.ID)

			c.Set("company", company)
			c.Set("companyID", company.ID)
			c.Set("end_subscription_alert", endSubscriptionAlert)
			c.Set("end_subscription_days", endSubscriptionDays)
			c.Set("is_admin", user.Role != nil && user.Role.Name == "admin")
			c.Set("is_cashier", user.Role != nil && user.Role.Name == "cashier")
			c.Set("is_waiter", user.Role != nil && user.Role.Name == "waiter")

			c.Next()
			return
		}

		// user yo‘q bo‘lsa JSON qaytarish
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Unauthorized, please login",
		})
		c.Abort()
	}
}
