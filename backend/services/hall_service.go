package services

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"gorm.io/gorm"
)

// Response schemas shu faylda yoki alohida dto.go faylda bo‘lishi mumkin
type OrderShortResponse struct {
	ID              uint    `json:"id"`
	IsActive        bool    `json:"is_active"`
	AdderID         uint    `json:"adder_id"`
	AdderFirstName  string  `json:"adder_first_name"`
	AdderLastName   string  `json:"adder_last_name"`
	WaiterID        *uint   `json:"waiter_id,omitempty"`
	WaiterFirstName *string `json:"waiter_first_name,omitempty"`
	WaiterLastName  *string `json:"waiter_last_name,omitempty"`
	TotalSumma      float64 `json:"total_summa"`
}

type PlaceResponseSchema struct {
	ID             uint                `json:"id"`
	Name           string              `json:"name"`
	Qty            int                 `json:"qty"`
	PlacePrice     float64             `json:"place_price"`
	PlacePriceType string              `json:"place_price_type"`
	HallID         uint                `json:"hall_id"`
	HallName       string              `json:"hall_name"`
	LastOrder      *OrderShortResponse `json:"last_order,omitempty"`
}

type HallMobileResponse struct {
	ID          uint                  `json:"id"`
	Name        string                `json:"name"`
	PlacesCount int                   `json:"places_count"`
	Places      []PlaceResponseSchema `json:"places"`
}

type HallMobileRequest struct {
	Name string `json:"name"`
}

// --- Service function ---
func GetHallsByCompany() ([]HallMobileResponse, error) {
	var halls []models.Hall
	if err := config.DB.Preload("Places.Orders.Adder").
		Preload("Places.Orders.Waiter").Find(&halls).Error; err != nil {
		return nil, err
	}


	var response []HallMobileResponse
	for _, hall := range halls {
		var placesResp []PlaceResponseSchema
		for _, place := range hall.Places {
			var lastOrder *models.Order
			for i := len(place.Orders) - 1; i >= 0; i-- {
				o := place.Orders[i]
				if o.IsActive != nil && *o.IsActive {
					lastOrder = &o
					break
				}
			}

			var lastOrderResp *OrderShortResponse
			if lastOrder != nil {
				lastOrderResp = &OrderShortResponse{
					ID: lastOrder.ID,
					IsActive: func() bool {
						if lastOrder.IsActive != nil {
							return *lastOrder.IsActive
						}
						return false
					}(),
					AdderID: lastOrder.Adder.ID,
					AdderFirstName: func() string {
						if lastOrder.Adder.FirstName != nil {
							return *lastOrder.Adder.FirstName
						}
						return ""
					}(),
					AdderLastName: func() string {
						if lastOrder.Adder.LastName != nil {
							return *lastOrder.Adder.LastName
						}
						return ""
					}(),
					WaiterID: lastOrder.WaiterID,
					WaiterFirstName: func() *string {
						if lastOrder.WaiterID != nil && lastOrder.Waiter.FirstName != nil {
							return lastOrder.Waiter.FirstName
						}
						return nil
					}(),
					WaiterLastName: func() *string {
						if lastOrder.WaiterID != nil && lastOrder.Waiter.LastName != nil {
							return lastOrder.Waiter.LastName
						}
						return nil
					}(),
					TotalSumma: func() float64 {
						if lastOrder.TotalPrice != nil {
							return *lastOrder.TotalPrice
						}
						return 0
					}(),
				}
			}

			placesResp = append(placesResp, PlaceResponseSchema{
				ID: place.ID,
				Name: func() string {
					if place.Name != "" {
						return place.Name
					}
					return ""
				}(),
				Qty: place.Qty,
				PlacePrice: func() float64 {
					if place.PlacePrice != nil {
						return *place.PlacePrice
					}
					return 0
				}(),
				PlacePriceType: func() string {
					if place.PlacePriceType != nil {
						return *place.PlacePriceType
					}
					return ""
				}(),
				HallID:    place.HallID,
				HallName:  hall.Name,
				LastOrder: lastOrderResp,
			})
		}

		response = append(response, HallMobileResponse{
			ID:          hall.ID,
			Name:        hall.Name,
			PlacesCount: len(hall.Places),
			Places:      placesResp,
		})
	}

	return response, nil
}


func CreateHall(db *gorm.DB, req HallMobileRequest) (HallMobileResponse, error) {
	// Create hall logic 
	hall := models.Hall{
		Name: req.Name,
	}

	if err := db.Create(&hall).Error; err != nil {
		return HallMobileResponse{}, err
	}

	// DTO qaytarish
	return HallMobileResponse{
		ID:              hall.ID,
		Name:            hall.Name,
		PlacesCount:     0,
		Places:          []PlaceResponseSchema{},
	}, nil


}

func UpdateHall(db *gorm.DB, id uint, req HallMobileRequest) (HallMobileResponse, error) {
	var hall models.Hall

	// Avval mavjud yozuvni topamiz
	if err := db.First(&hall, id).Error; err != nil {
		return HallMobileResponse{}, err
	}

	// Fieldlarni yangilaymiz
	hall.Name = req.Name

	// Saqlaymiz
	if err := db.Save(&hall).Error; err != nil {
		return HallMobileResponse{}, err
	}

	// DTO qaytaramiz
	return HallMobileResponse{
		ID:              hall.ID,
		Name:            hall.Name,
		PlacesCount:     0,
		Places:          []PlaceResponseSchema{},
	}, nil
}

func DeleteHall(db *gorm.DB, id uint) error {
	return db.Unscoped().Delete(&models.Hall{}, id).Error
}
