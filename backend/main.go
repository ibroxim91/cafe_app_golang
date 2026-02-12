package backend

import (
	"log"
	"time"

	"cafe-app/backend/api/middlewares"
	"cafe-app/backend/api/routes"
	"cafe-app/backend/config"
	"cafe-app/backend/models"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	_ "modernc.org/sqlite"
)

func initDB() {
	var err error
	config.DB, err = gorm.Open(sqlite.Open("cafe.db"), &gorm.Config{})
	if err != nil {
		log.Fatal("failed to connect database:", err)
	}

	// Auto migrate
	err = config.DB.AutoMigrate(&models.Role{}, &models.User{}, &models.Hall{}, &models.Place{},
		&models.Food{}, &models.Category{}, &models.Order{}, &models.OrderItem{}, &models.WaiterStatistics{},
		&models.Company{})
	if err != nil {
		log.Fatal("failed to migrate database:", err)
	}
}

func StartServer() {
	// DB ulanish va migrate
	initDB()

	r := gin.Default()

	// CORS middlewareni eng birinchi qo‘y
	r.Use(cors.New(cors.Config{
		AllowAllOrigins:  true,
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           24 * time.Hour,
	}))

	// Keyin boshqa middlewarelar
	r.Use(middlewares.AuthMiddleware())
	r.Use(middlewares.DBMiddleware(config.DB))

	// Statik fayl (test uchun)
	r.StaticFile("/", "./frontend/index.html")
	r.Static("/pages", "./frontend/public/pages")
	r.Static("/assets", "./frontend/assets")
	r.POST("/auth/access", routes.LoginHandler)
	r.GET("/auth/me", routes.GetUserData)
	r.GET("/api/check", routes.CheckCompany)
	r.GET("/api/check-subscription", routes.CheckSubscription)
	r.GET("/api/halls", routes.GetHallsHandler)
	r.GET("/api/places", routes.GetPlacesHandler)
	r.GET("/api/categories", routes.GetCategoriesHandler)
	r.GET("/api/foods", routes.GetFoodsHandler)

	// Serverni fon rejimida ishga tushiramiz
	go func() {
		if err := r.Run(":8080"); err != nil {
			log.Fatal(err)
		}
	}()
}
