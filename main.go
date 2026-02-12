package main

import (
	"embed"
	"log"
	"os"

	// modul nomini go.mod dagi bilan mos yoz
	"cafe-app/backend/api/handlers"
	"cafe-app/backend"

	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"
)

//go:embed all:frontend/dist
var assets embed.FS

//go:embed cafe.db
var dbFile []byte

func main() {
	// Log fayl
	f, e := os.OpenFile("app.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0644)
	if e != nil {
		log.Fatal("cannot open log file:", e)
	}
	defer f.Close()
	log.SetOutput(f)

	// Gin serverni alohida goroutine’da ishga tushiramiz
	backend.StartServer()

	// Wails App
	app := NewApp()
	foodApp := handlers.NewApp()
	hallApp := handlers.NewHallsApp()
	placesApp := handlers.NewPlacesApp()
	personalApp := handlers.NewPersonalApp()
	companyApp := handlers.NewCompanyApp()
	orderApp := handlers.NewOrderApp()

	err := wails.Run(&options.App{
		Title:  "cafe-app",
		Width:  1024,
		Height: 768,
		AssetServer: &assetserver.Options{
			Assets: assets,
		},
		BackgroundColour: &options.RGBA{R: 27, G: 38, B: 54, A: 1},
		OnStartup:        app.startup,
		Bind: []interface{}{
			app,
			foodApp,
			hallApp,
			placesApp,
			personalApp,
			companyApp,
			orderApp,
		},
	})

	if err != nil {
		println("Error:", err.Error())
	}
}
