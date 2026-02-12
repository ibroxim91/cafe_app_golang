package services

import (
	"cafe-app/backend/models"
	"fmt"

	"gorm.io/gorm"
)

type OrderShortResponseForPlaces struct {
	ID              uint     `json:"id"`
	IsActive        *bool    `json:"is_active"`
	AdderID         uint     `json:"adder_id"`
	AdderFirstName  *string  `json:"adder_first_name"`
	AdderLastName   *string  `json:"adder_last_name"`
	WaiterID        *uint    `json:"waiter_id"`
	WaiterFirstName *string  `json:"waiter_first_name"`
	WaiterLastName  *string  `json:"waiter_last_name"`
	TotalSumma      *float64 `json:"total_summa"`
}

// Response structs
type PlaceResponse struct {
	ID             uint                         `json:"id"`
	Name           string                       `json:"name"`
	Qty            int                          `json:"qty"`
	PlacePrice     *float64                     `json:"place_price"`
	PlacePriceType *string                      `json:"place_price_type"`
	HallID         uint                         `json:"hall_id"`
	HallName       *string                      `json:"hall_name"`
	LastOrder      *OrderShortResponseForPlaces `json:"last_order"`
}

type PlaceRequest struct {
	Name           string   `json:"name"`
	Qty            int      `json:"qty"`
	HallID         uint     `json:"hall_id"`
	PlacePrice     *float64 `json:"place_price"`
	PlacePriceType *string  `json:"place_price_type"`
}

// GetPlacesWithOrders DB query + mapping to response
func GetPlacesWithOrders(db *gorm.DB) ([]PlaceResponse, error) {
	var places []models.Place

	err := db.Preload("Hall").
		Preload("Orders.Adder").
		Preload("Orders.Waiter").
		Order("id desc").
		Find(&places).Error

	if err != nil {
		return nil, err
	}

	var responses []PlaceResponse
	for _, place := range places {
		var lastOrder *models.Order

		// oxirgi active orderni topamiz
		for i := len(place.Orders) - 1; i >= 0; i-- {
			o := place.Orders[i]
			if o.IsActive != nil && *o.IsActive {
				lastOrder = &o
				break
			}
		}

		var hallName *string
		if place.Hall.Name != "" {
			hallName = &place.Hall.Name
		}

		var orderResp *OrderShortResponseForPlaces
		if lastOrder != nil {
			orderResp = &OrderShortResponseForPlaces{
				ID:              lastOrder.ID,
				IsActive:        lastOrder.IsActive, // bu *bool, to‘g‘ri
				AdderID:         lastOrder.Adder.ID,
				AdderFirstName:  lastOrder.Adder.FirstName, // bu *string, to‘g‘ri
				AdderLastName:   lastOrder.Adder.LastName,  // bu *string, to‘g‘ri
				WaiterID:        lastOrder.WaiterID,
				WaiterFirstName: lastOrder.Waiter.FirstName, // bu *string, to‘g‘ri
				WaiterLastName:  lastOrder.Waiter.LastName,  // bu *string, to‘g‘ri
				TotalSumma:      lastOrder.TotalPrice,       // bu *float64, to‘g‘ri
			}
		}

		responses = append(responses, PlaceResponse{
			ID:             place.ID,
			Name:           place.Name,
			Qty:            place.Qty,
			PlacePrice:     place.PlacePrice,
			PlacePriceType: place.PlacePriceType,
			HallID:         place.HallID,
			HallName:       hallName,
			LastOrder:      orderResp,
		})
	}

	fmt.Println(responses)
	return responses, nil
}

func CreatePlace(db *gorm.DB, place PlaceRequest) (PlaceResponse, error) {
	newPlace := models.Place{
		Name:           place.Name,
		Qty:            place.Qty,
		HallID:         place.HallID,
		PlacePrice:     place.PlacePrice,
		PlacePriceType: place.PlacePriceType,
	}

	if err := db.Create(&newPlace).Error; err != nil {
		return PlaceResponse{}, err
	}

	// DTO qaytarish
	return PlaceResponse{
		ID:             newPlace.ID,
		Name:           newPlace.Name,
		Qty:            newPlace.Qty,
		PlacePrice:     newPlace.PlacePrice,
		PlacePriceType: newPlace.PlacePriceType,
		HallID:         newPlace.HallID,
		HallName:       &newPlace.Hall.Name,
		LastOrder:      nil,
	}, nil
}

func UpdatePlace(db *gorm.DB, id uint, place PlaceRequest) (PlaceResponse, error) {
	var placeObj models.Place

	// Avval mavjud yozuvni topamiz
	if err := db.First(&placeObj, id).Error; err != nil {
		return PlaceResponse{}, err
	}

	// Fieldlarni yangilaymiz
	placeObj.Name = place.Name
	placeObj.Qty = place.Qty
	placeObj.HallID = place.HallID
	placeObj.PlacePrice = place.PlacePrice
	placeObj.PlacePriceType = place.PlacePriceType

	// Saqlaymiz
	if err := db.Save(&placeObj).Error; err != nil {
		return PlaceResponse{}, err
	}

	// DTO qaytaramiz
	return PlaceResponse{
		ID:             placeObj.ID,
		Name:           placeObj.Name,
		Qty:            placeObj.Qty,
		PlacePrice:     placeObj.PlacePrice,
		PlacePriceType: placeObj.PlacePriceType,
		HallID:         placeObj.HallID,
		HallName:       &placeObj.Hall.Name,
		LastOrder:      nil,
	}, nil

}

func DeletePlace(db *gorm.DB, id uint) error {
	return db.Unscoped().Delete(&models.Place{}, id).Error
}



func GetPlaceByID(db *gorm.DB, id uint) (PlaceResponse, error) {
	var placeObj models.Place

	if err := db.First(&placeObj, id).Error; err != nil {
		return PlaceResponse{}, err
	}

	return PlaceResponse{
		ID:             placeObj.ID,
		Name:           placeObj.Name,
		Qty:            placeObj.Qty,
		PlacePrice:     placeObj.PlacePrice,
		PlacePriceType: placeObj.PlacePriceType,
		HallID:         placeObj.HallID,
		HallName:       &placeObj.Hall.Name,
		LastOrder:      nil,
	}, nil

}
