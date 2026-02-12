package services

import (
	"cafe-app/backend/models"
	"fmt"

	"gorm.io/gorm"
)

// OrderItemCreate - foydalanuvchi yuboradigan item

type OrderItemCreate struct {
	FoodID     uint    `json:"food_id"`
	WeightType string  `json:"weight_type"`
	Quantity   float64 `json:"quantity"`
	Price      float64 `json:"price"`
}

// OrderCreate - yangi order yaratish uchun request
type OrderCreate struct {
	UserID    uint              `json:"user_id"`
	PlaceID   *uint             `json:"place_id"`
	WaiterID  *uint             `json:"waiter_id"`
	OrderType string            `json:"order_type"`
	Items     []OrderItemCreate `json:"items"`
}

// OrderItemResponse - javobda qaytariladigan item
type OrderItemResponse struct {
	ID         uint    `json:"id"`
	FoodID     uint    `json:"food_id"`
	WeightType string  `json:"weight_type"`
	Quantity   float64 `json:"quantity"`
	Price      float64 `json:"price"`
}

// OrderResponse - javob struct
type OrderResponse struct {
	ID         uint                `json:"id"`
	UserID     uint                `json:"user_id"`
	PlaceID    *uint               `json:"place_id"`
	WaiterID   *uint               `json:"waiter_id"`
	OrderType  string              `json:"order_type"`
	TotalPrice float64             `json:"total_price"`
	Items      []OrderItemResponse `json:"items"`
}

type OrderItemUpdate struct {
	Delete bool           `json:"delete"`
	Item   OrderItemInput `json:"item"`
}

type OrderItemInput struct {
	FoodID     uint    `json:"food_id"`
	WeightType string  `json:"weight_type"`
	Quantity   float64 `json:"quantity"`
	Price      float64 `json:"price"`
}

func CreateOrder(db *gorm.DB, req OrderCreate) (OrderResponse, error) {
	// Order modelini yaratish
	order := models.Order{
		UserID:    req.UserID,
		PlaceID:   req.PlaceID,
		WaiterID:  req.WaiterID,
		OrderType: models.OrderTypeEnum(req.OrderType), // enum bo'lsa cast qilamiz
	}

	var totalPrice float64
	var items []models.OrderItem

	// Itemlarni qo‘shish
	for _, item := range req.Items {
		orderItem := models.OrderItem{
			FoodID:     item.FoodID,
			WeightType: item.WeightType,
			Quantity:   item.Quantity,
			Price:      item.Price,
		}
		totalPrice += item.Price * item.Quantity
		items = append(items, orderItem)
	}

	order.TotalPrice = &totalPrice
	order.Items = items

	// DB ga saqlash
	if err := db.Create(&order).Error; err != nil {
		return OrderResponse{}, err
	}

	// Javob structini tayyorlash
	resp := OrderResponse{
		ID:         order.ID,
		UserID:     order.UserID,
		PlaceID:    order.PlaceID,
		WaiterID:   order.WaiterID,
		OrderType:  string(order.OrderType),
		TotalPrice: totalPrice,
	}

	for _, it := range order.Items {
		resp.Items = append(resp.Items, OrderItemResponse{
			ID:         it.ID,
			FoodID:     it.FoodID,
			WeightType: it.WeightType,
			Quantity:   it.Quantity,
			Price:      it.Price,
		})
	}

	return resp, nil
}

func UpdateOrder(db *gorm.DB, orderID uint, data OrderItemUpdate) (*models.Order, error) {
	var order models.Order
	// Order mavjudligini tekshirish
	if err := db.Preload("Items.Food").Preload("Waiter").First(&order, orderID).Error; err != nil {
		return nil, fmt.Errorf("order not found: %w", err)
	}

	var orderItem models.OrderItem
	// Itemni topish
	err := db.Preload("Food").
		Where("order_id = ? AND food_id = ?", order.ID, data.Item.FoodID).
		First(&orderItem).Error

	if err == nil {
		// Item mavjud
		if data.Delete {
			if err := db.Delete(&orderItem).Error; err != nil {
				return nil, err
			}
		} else {
			// Narxni food’dan olish
			price := 0.0
			if orderItem.WeightType == "pors" {
				price = float64(*orderItem.Food.Price)
			} else {
				price = float64(*orderItem.Food.PriceKg)
			}
			orderItem.Quantity = data.Item.Quantity
			orderItem.WeightType = data.Item.WeightType
			orderItem.Price = price
			if err := db.Save(&orderItem).Error; err != nil {
				return nil, err
			}
		}
	} else {
		// Item topilmadi → yangi qo‘shish
		newItem := models.OrderItem{
			OrderID:    order.ID,
			FoodID:     data.Item.FoodID,
			WeightType: data.Item.WeightType,
			Quantity:   data.Item.Quantity,
			Price:      data.Item.Price,
		}
		if err := db.Create(&newItem).Error; err != nil {
			return nil, err
		}
	}

	// Total price qayta hisoblash
	var totalPrice float64
	for _, item := range order.Items {
		price := 0.0
		if item.WeightType == "pors" {
			price = float64(*item.Food.Price)
		} else {
			price = float64(*item.Food.PriceKg)
		}
		totalPrice += price * item.Quantity
	}
	order.TotalPrice = &totalPrice

	// Waiter fee hisoblash (agar waiter bo‘lsa)
	if order.WaiterID != nil {
		waiterFee, err := CalculateWaiterFee(db, *order.Waiter, order)
		if err != nil {
			return nil, err
		}
		order.WaiterFee = &waiterFee
	}

	// Orderni saqlash
	if err := db.Save(&order).Error; err != nil {
		return nil, err
	}

	return &order, nil
}

func CalculateWaiterFee(db *gorm.DB, waiter models.User, order models.Order) (float64, error) {
	waiterSumma := waiter.WaiterSumma
	waiterSummaType := waiter.WaiterSummaType

	// Agar waiter_summa bo'sh bo'lsa, kompaniya darajasidan olish
	if waiterSumma == nil {
		var company models.Company
		if err := db.First(&company).Error; err != nil {
			return 0, fmt.Errorf("company not found: %w", err)
		}
		waiterSumma = company.WaiterSumma
		if company.WaiterSummaType != nil && *company.WaiterSummaType != "" {
			waiterSummaType = company.WaiterSummaType
		} else {
			defaultType := "procent"
			waiterSummaType = &defaultType
		}
	}

	// Hisoblash
	if waiterSummaType != nil && *waiterSummaType == "procent" {
		if order.TotalPrice != nil && waiterSumma != nil {
			return (*order.TotalPrice * *waiterSumma) / 100, nil
		}
		return 0, nil
	}

	if waiterSumma != nil {
		return *waiterSumma, nil
	}
	return 0, nil
}

// OrderDetail javob struct
type OrderDetail struct {
	ID          uint                `json:"id"`
	OrderType   string              `json:"order_type"`
	Adder       UserResponse        `json:"adder"`
	Waiter      *UserResponse       `json:"waiter,omitempty"`
	Place       *OrderPlaceResponse `json:"place,omitempty"`
	Items       []OrderItemResponse `json:"items"`
	TotalPrice  float64             `json:"total_price"`
	IsActive    bool                `json:"is_active"`
	RegDate     string              `json:"reg_date"`
	WaiterFee   float64             `json:"waiter_fee"`
	TotalAmount float64             `json:"total_amount"`
}

type UserResponse struct {
	ID        uint   `json:"id"`
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Role      string `json:"role"`
}

type OrderPlaceResponse struct {
	ID       uint   `json:"id"`
	Name     string `json:"name"`
	Qty      int    `json:"qty"`
	HallID   uint   `json:"hall_id"`
	HallName string `json:"hall_name"`
}

// GetOrder – orderni DB’dan olish
func GetOrder(db *gorm.DB, orderID uint) (*OrderDetail, error) {
	var order models.Order

	// Preload orqali barcha relation’larni yuklash
	if err := db.
		Preload("Place").
		Preload("Place.Hall").
		Preload("Items.Food").
		Preload("Adder.Role").
		Preload("Waiter.Role").
		First(&order, "id = ? ", orderID).Error; err != nil {
		return nil, err
	}

	// Waiter mapping
	var waiter *UserResponse
	if order.Waiter != nil {
		waiter = &UserResponse{
			ID:        order.Waiter.ID,
			FirstName: *order.Waiter.FirstName,
			LastName:  *order.Waiter.LastName,
			Role:      order.Waiter.Role.Name,
		}
	}

	// Place mapping
	var place *OrderPlaceResponse
	if order.Place != nil {
		place = &OrderPlaceResponse{
			ID:       order.Place.ID,
			Name:     order.Place.Name,
			Qty:      order.Place.Qty,
			HallID:   order.Place.HallID,
			HallName: order.Place.Hall.Name,
		}
	}

	// Items mapping
	items := make([]OrderItemResponse, 0)
	for _, item := range order.Items {
		items = append(items, OrderItemResponse{
			ID:         item.ID,
			FoodID:     item.FoodID,
			WeightType: item.WeightType,
			Quantity:   item.Quantity,
			Price:      item.Price,
		})
	}

	// Response qaytarish
	resp := &OrderDetail{
		ID:        order.ID,
		OrderType: string(order.OrderType),
		Adder: UserResponse{
			ID:        order.Adder.ID,
			FirstName: *order.Adder.FirstName,
			LastName:  *order.Adder.LastName,
			Role:      order.Adder.Role.Name,
		},
		Waiter:      waiter,
		Place:       place,
		Items:       items,
		TotalPrice:  *order.TotalPrice,
		IsActive:    *order.IsActive,
		RegDate:     order.CreatedAt.Format("2006-01-02 15:04:05"),
		WaiterFee:   *order.WaiterFee,
		TotalAmount: *order.TotalAmount,
	}

	return resp, nil
}
