export namespace models {
	
	export class Food {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    ExternalID?: string;
	    Name: string;
	    Image?: string;
	    DefaultFood?: boolean;
	    Price?: number;
	    PriceKg?: number;
	    Quantity?: number;
	    WeightType?: string;
	    CategoryID?: number;
	    Category: Category;
	    Description?: string;
	    Status: string;
	    // Go type: time
	    StatusChangedAt?: any;
	
	    static createFrom(source: any = {}) {
	        return new Food(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.ExternalID = source["ExternalID"];
	        this.Name = source["Name"];
	        this.Image = source["Image"];
	        this.DefaultFood = source["DefaultFood"];
	        this.Price = source["Price"];
	        this.PriceKg = source["PriceKg"];
	        this.Quantity = source["Quantity"];
	        this.WeightType = source["WeightType"];
	        this.CategoryID = source["CategoryID"];
	        this.Category = this.convertValues(source["Category"], Category);
	        this.Description = source["Description"];
	        this.Status = source["Status"];
	        this.StatusChangedAt = this.convertValues(source["StatusChangedAt"], null);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Category {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    ExternalID?: string;
	    Name: string;
	    Image?: string;
	    DefaultCategory?: boolean;
	    Description?: string;
	    Foods: Food[];
	    CompanyID?: number;
	
	    static createFrom(source: any = {}) {
	        return new Category(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.ExternalID = source["ExternalID"];
	        this.Name = source["Name"];
	        this.Image = source["Image"];
	        this.DefaultCategory = source["DefaultCategory"];
	        this.Description = source["Description"];
	        this.Foods = this.convertValues(source["Foods"], Food);
	        this.CompanyID = source["CompanyID"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class WaiterStatistics {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    WaiterID: number;
	    TotalOrders: number;
	    PaidOrders: number;
	    UnpaidOrders: number;
	    TotalAmount: number;
	    Waiter: User;
	    Orders: Order[];
	
	    static createFrom(source: any = {}) {
	        return new WaiterStatistics(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.WaiterID = source["WaiterID"];
	        this.TotalOrders = source["TotalOrders"];
	        this.PaidOrders = source["PaidOrders"];
	        this.UnpaidOrders = source["UnpaidOrders"];
	        this.TotalAmount = source["TotalAmount"];
	        this.Waiter = this.convertValues(source["Waiter"], User);
	        this.Orders = this.convertValues(source["Orders"], Order);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class OrderItem {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    OrderID: number;
	    FoodID: number;
	    WeightType: string;
	    Quantity: number;
	    Price: number;
	    Order: Order;
	    Food: Food;
	
	    static createFrom(source: any = {}) {
	        return new OrderItem(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.OrderID = source["OrderID"];
	        this.FoodID = source["FoodID"];
	        this.WeightType = source["WeightType"];
	        this.Quantity = source["Quantity"];
	        this.Price = source["Price"];
	        this.Order = this.convertValues(source["Order"], Order);
	        this.Food = this.convertValues(source["Food"], Food);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Role {
	    ID: number;
	    Name: string;
	    Users: User[];
	
	    static createFrom(source: any = {}) {
	        return new Role(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.Name = source["Name"];
	        this.Users = this.convertValues(source["Users"], User);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class User {
	    ID: number;
	    FirstName?: string;
	    LastName?: string;
	    Username: string;
	    RoleID?: number;
	    Phone?: string;
	    HashedPassword: string;
	    TelegramID?: string;
	    IsActive?: boolean;
	    IsAdmin?: boolean;
	    ExternalID?: string;
	    Role?: Role;
	    WaiterSumma?: number;
	    WaiterSummaType?: string;
	
	    static createFrom(source: any = {}) {
	        return new User(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.FirstName = source["FirstName"];
	        this.LastName = source["LastName"];
	        this.Username = source["Username"];
	        this.RoleID = source["RoleID"];
	        this.Phone = source["Phone"];
	        this.HashedPassword = source["HashedPassword"];
	        this.TelegramID = source["TelegramID"];
	        this.IsActive = source["IsActive"];
	        this.IsAdmin = source["IsAdmin"];
	        this.ExternalID = source["ExternalID"];
	        this.Role = this.convertValues(source["Role"], Role);
	        this.WaiterSumma = source["WaiterSumma"];
	        this.WaiterSummaType = source["WaiterSummaType"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Order {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    ExternalID?: string;
	    UserID: number;
	    WaiterID?: number;
	    PlaceID?: number;
	    IsActive?: boolean;
	    Status: string;
	    OrderType: string;
	    Paid?: boolean;
	    PaymentMethod?: string;
	    PaymentAmount?: number;
	    // Go type: time
	    PaymentDate?: any;
	    WaiterFee?: number;
	    PlaceFee?: number;
	    TotalPrice?: number;
	    TotalAmount?: number;
	    IsCalculate?: boolean;
	    WaiterStatisticsID?: number;
	    Notes?: string;
	    Adder?: User;
	    Waiter?: User;
	    Place?: Place;
	    Items: OrderItem[];
	    WaiterStatistics?: WaiterStatistics;
	
	    static createFrom(source: any = {}) {
	        return new Order(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.ExternalID = source["ExternalID"];
	        this.UserID = source["UserID"];
	        this.WaiterID = source["WaiterID"];
	        this.PlaceID = source["PlaceID"];
	        this.IsActive = source["IsActive"];
	        this.Status = source["Status"];
	        this.OrderType = source["OrderType"];
	        this.Paid = source["Paid"];
	        this.PaymentMethod = source["PaymentMethod"];
	        this.PaymentAmount = source["PaymentAmount"];
	        this.PaymentDate = this.convertValues(source["PaymentDate"], null);
	        this.WaiterFee = source["WaiterFee"];
	        this.PlaceFee = source["PlaceFee"];
	        this.TotalPrice = source["TotalPrice"];
	        this.TotalAmount = source["TotalAmount"];
	        this.IsCalculate = source["IsCalculate"];
	        this.WaiterStatisticsID = source["WaiterStatisticsID"];
	        this.Notes = source["Notes"];
	        this.Adder = this.convertValues(source["Adder"], User);
	        this.Waiter = this.convertValues(source["Waiter"], User);
	        this.Place = this.convertValues(source["Place"], Place);
	        this.Items = this.convertValues(source["Items"], OrderItem);
	        this.WaiterStatistics = this.convertValues(source["WaiterStatistics"], WaiterStatistics);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Place {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    ExternalID?: string;
	    Name: string;
	    Qty: number;
	    HallID: number;
	    Hall: Hall;
	    PlacePrice?: number;
	    PlacePriceType?: string;
	    orders: Order[];
	
	    static createFrom(source: any = {}) {
	        return new Place(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.ExternalID = source["ExternalID"];
	        this.Name = source["Name"];
	        this.Qty = source["Qty"];
	        this.HallID = source["HallID"];
	        this.Hall = this.convertValues(source["Hall"], Hall);
	        this.PlacePrice = source["PlacePrice"];
	        this.PlacePriceType = source["PlacePriceType"];
	        this.orders = this.convertValues(source["orders"], Order);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Hall {
	    ID: number;
	    // Go type: time
	    CreatedAt: any;
	    // Go type: time
	    UpdatedAt: any;
	    // Go type: gorm
	    DeletedAt: any;
	    ExternalID?: string;
	    Name: string;
	    Places: Place[];
	
	    static createFrom(source: any = {}) {
	        return new Hall(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ID = source["ID"];
	        this.CreatedAt = this.convertValues(source["CreatedAt"], null);
	        this.UpdatedAt = this.convertValues(source["UpdatedAt"], null);
	        this.DeletedAt = this.convertValues(source["DeletedAt"], null);
	        this.ExternalID = source["ExternalID"];
	        this.Name = source["Name"];
	        this.Places = this.convertValues(source["Places"], Place);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	
	

}

export namespace services {
	
	export class CategoryCreateRequest {
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new CategoryCreateRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	    }
	}
	export class FoodShortResponse {
	    id: number;
	    name: string;
	    image?: string;
	    price?: number;
	
	    static createFrom(source: any = {}) {
	        return new FoodShortResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.image = source["image"];
	        this.price = source["price"];
	    }
	}
	export class CategoryResponse {
	    id: number;
	    name: string;
	    image?: string;
	    description?: string;
	    default_category?: boolean;
	    foods: FoodShortResponse[];
	
	    static createFrom(source: any = {}) {
	        return new CategoryResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.image = source["image"];
	        this.description = source["description"];
	        this.default_category = source["default_category"];
	        this.foods = this.convertValues(source["foods"], FoodShortResponse);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CategoryUpdateRequest {
	    name?: string;
	
	    static createFrom(source: any = {}) {
	        return new CategoryUpdateRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	    }
	}
	export class CompanyService {
	    id: number;
	    name: string;
	    email: string;
	    phone: string;
	    address: string;
	    description: string;
	    os_match?: boolean;
	    // Go type: time
	    deactivated_date?: any;
	    waiter_summa?: number;
	    waiter_summa_type?: string;
	
	    static createFrom(source: any = {}) {
	        return new CompanyService(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.email = source["email"];
	        this.phone = source["phone"];
	        this.address = source["address"];
	        this.description = source["description"];
	        this.os_match = source["os_match"];
	        this.deactivated_date = this.convertValues(source["deactivated_date"], null);
	        this.waiter_summa = source["waiter_summa"];
	        this.waiter_summa_type = source["waiter_summa_type"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class CompanyUpdateService {
	    name: string;
	    address: string;
	    email: string;
	    phone: string;
	    description: string;
	
	    static createFrom(source: any = {}) {
	        return new CompanyUpdateService(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.address = source["address"];
	        this.email = source["email"];
	        this.phone = source["phone"];
	        this.description = source["description"];
	    }
	}
	export class FoodCreateResponseSchema {
	    name: string;
	    price?: number;
	    price_kg?: number;
	    image?: string;
	    category_id?: number;
	    description?: string;
	    default_food?: boolean;
	    status: string;
	
	    static createFrom(source: any = {}) {
	        return new FoodCreateResponseSchema(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.price = source["price"];
	        this.price_kg = source["price_kg"];
	        this.image = source["image"];
	        this.category_id = source["category_id"];
	        this.description = source["description"];
	        this.default_food = source["default_food"];
	        this.status = source["status"];
	    }
	}
	
	export class FoodsResponseSchema {
	    id: number;
	    name: string;
	    price?: number;
	    price_kg?: number;
	    image?: string;
	    status: string;
	    category_id?: number;
	    category_name: string;
	    description?: string;
	    default_food?: boolean;
	    weight_type?: string;
	
	    static createFrom(source: any = {}) {
	        return new FoodsResponseSchema(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.price = source["price"];
	        this.price_kg = source["price_kg"];
	        this.image = source["image"];
	        this.status = source["status"];
	        this.category_id = source["category_id"];
	        this.category_name = source["category_name"];
	        this.description = source["description"];
	        this.default_food = source["default_food"];
	        this.weight_type = source["weight_type"];
	    }
	}
	export class HallMobileRequest {
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new HallMobileRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	    }
	}
	export class OrderShortResponse {
	    id: number;
	    is_active: boolean;
	    adder_id: number;
	    adder_first_name: string;
	    adder_last_name: string;
	    waiter_id?: number;
	    waiter_first_name?: string;
	    waiter_last_name?: string;
	    total_summa: number;
	
	    static createFrom(source: any = {}) {
	        return new OrderShortResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.is_active = source["is_active"];
	        this.adder_id = source["adder_id"];
	        this.adder_first_name = source["adder_first_name"];
	        this.adder_last_name = source["adder_last_name"];
	        this.waiter_id = source["waiter_id"];
	        this.waiter_first_name = source["waiter_first_name"];
	        this.waiter_last_name = source["waiter_last_name"];
	        this.total_summa = source["total_summa"];
	    }
	}
	export class PlaceResponseSchema {
	    id: number;
	    name: string;
	    qty: number;
	    place_price: number;
	    place_price_type: string;
	    hall_id: number;
	    hall_name: string;
	    last_order?: OrderShortResponse;
	
	    static createFrom(source: any = {}) {
	        return new PlaceResponseSchema(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.qty = source["qty"];
	        this.place_price = source["place_price"];
	        this.place_price_type = source["place_price_type"];
	        this.hall_id = source["hall_id"];
	        this.hall_name = source["hall_name"];
	        this.last_order = this.convertValues(source["last_order"], OrderShortResponse);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class HallMobileResponse {
	    id: number;
	    name: string;
	    places_count: number;
	    places: PlaceResponseSchema[];
	
	    static createFrom(source: any = {}) {
	        return new HallMobileResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.places_count = source["places_count"];
	        this.places = this.convertValues(source["places"], PlaceResponseSchema);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class OrderItemCreate {
	    food_id: number;
	    weight_type: string;
	    quantity: number;
	    price: number;
	
	    static createFrom(source: any = {}) {
	        return new OrderItemCreate(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.food_id = source["food_id"];
	        this.weight_type = source["weight_type"];
	        this.quantity = source["quantity"];
	        this.price = source["price"];
	    }
	}
	export class OrderCreate {
	    user_id: number;
	    place_id?: number;
	    waiter_id?: number;
	    order_type: string;
	    items: OrderItemCreate[];
	
	    static createFrom(source: any = {}) {
	        return new OrderCreate(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.user_id = source["user_id"];
	        this.place_id = source["place_id"];
	        this.waiter_id = source["waiter_id"];
	        this.order_type = source["order_type"];
	        this.items = this.convertValues(source["items"], OrderItemCreate);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class OrderItemResponse {
	    id: number;
	    food_id: number;
	    weight_type: string;
	    quantity: number;
	    price: number;
	
	    static createFrom(source: any = {}) {
	        return new OrderItemResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.food_id = source["food_id"];
	        this.weight_type = source["weight_type"];
	        this.quantity = source["quantity"];
	        this.price = source["price"];
	    }
	}
	export class OrderPlaceResponse {
	    id: number;
	    name: string;
	    qty: number;
	    hall_id: number;
	    hall_name: string;
	
	    static createFrom(source: any = {}) {
	        return new OrderPlaceResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.qty = source["qty"];
	        this.hall_id = source["hall_id"];
	        this.hall_name = source["hall_name"];
	    }
	}
	export class UserResponse {
	    id: number;
	    first_name: string;
	    last_name: string;
	    role: string;
	
	    static createFrom(source: any = {}) {
	        return new UserResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.first_name = source["first_name"];
	        this.last_name = source["last_name"];
	        this.role = source["role"];
	    }
	}
	export class OrderDetail {
	    id: number;
	    order_type: string;
	    adder: UserResponse;
	    waiter?: UserResponse;
	    place?: OrderPlaceResponse;
	    items: OrderItemResponse[];
	    total_price: number;
	    is_active: boolean;
	    reg_date: string;
	    waiter_fee: number;
	    total_amount: number;
	
	    static createFrom(source: any = {}) {
	        return new OrderDetail(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.order_type = source["order_type"];
	        this.adder = this.convertValues(source["adder"], UserResponse);
	        this.waiter = this.convertValues(source["waiter"], UserResponse);
	        this.place = this.convertValues(source["place"], OrderPlaceResponse);
	        this.items = this.convertValues(source["items"], OrderItemResponse);
	        this.total_price = source["total_price"];
	        this.is_active = source["is_active"];
	        this.reg_date = source["reg_date"];
	        this.waiter_fee = source["waiter_fee"];
	        this.total_amount = source["total_amount"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class OrderItemInput {
	    food_id: number;
	    weight_type: string;
	    quantity: number;
	    price: number;
	
	    static createFrom(source: any = {}) {
	        return new OrderItemInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.food_id = source["food_id"];
	        this.weight_type = source["weight_type"];
	        this.quantity = source["quantity"];
	        this.price = source["price"];
	    }
	}
	
	export class OrderItemUpdate {
	    delete: boolean;
	    item: OrderItemInput;
	
	    static createFrom(source: any = {}) {
	        return new OrderItemUpdate(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.delete = source["delete"];
	        this.item = this.convertValues(source["item"], OrderItemInput);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class OrderResponse {
	    id: number;
	    user_id: number;
	    place_id?: number;
	    waiter_id?: number;
	    order_type: string;
	    total_price: number;
	    items: OrderItemResponse[];
	
	    static createFrom(source: any = {}) {
	        return new OrderResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.user_id = source["user_id"];
	        this.place_id = source["place_id"];
	        this.waiter_id = source["waiter_id"];
	        this.order_type = source["order_type"];
	        this.total_price = source["total_price"];
	        this.items = this.convertValues(source["items"], OrderItemResponse);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class OrderShortResponseForPlaces {
	    id: number;
	    is_active?: boolean;
	    adder_id: number;
	    adder_first_name?: string;
	    adder_last_name?: string;
	    waiter_id?: number;
	    waiter_first_name?: string;
	    waiter_last_name?: string;
	    total_summa?: number;
	
	    static createFrom(source: any = {}) {
	        return new OrderShortResponseForPlaces(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.is_active = source["is_active"];
	        this.adder_id = source["adder_id"];
	        this.adder_first_name = source["adder_first_name"];
	        this.adder_last_name = source["adder_last_name"];
	        this.waiter_id = source["waiter_id"];
	        this.waiter_first_name = source["waiter_first_name"];
	        this.waiter_last_name = source["waiter_last_name"];
	        this.total_summa = source["total_summa"];
	    }
	}
	export class PersonalCreateRequest {
	    first_name?: string;
	    last_name?: string;
	    username?: string;
	    role_id: number;
	    phone?: string;
	    password?: string;
	    is_active?: boolean;
	
	    static createFrom(source: any = {}) {
	        return new PersonalCreateRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.first_name = source["first_name"];
	        this.last_name = source["last_name"];
	        this.username = source["username"];
	        this.role_id = source["role_id"];
	        this.phone = source["phone"];
	        this.password = source["password"];
	        this.is_active = source["is_active"];
	    }
	}
	export class PersonalResponse {
	    id: number;
	    first_name?: string;
	    last_name?: string;
	    role?: string;
	    role_id: number;
	    phone?: string;
	    username?: string;
	    password?: string;
	    is_active?: boolean;
	    waiter_summa?: number;
	    waiter_summa_type?: string;
	
	    static createFrom(source: any = {}) {
	        return new PersonalResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.first_name = source["first_name"];
	        this.last_name = source["last_name"];
	        this.role = source["role"];
	        this.role_id = source["role_id"];
	        this.phone = source["phone"];
	        this.username = source["username"];
	        this.password = source["password"];
	        this.is_active = source["is_active"];
	        this.waiter_summa = source["waiter_summa"];
	        this.waiter_summa_type = source["waiter_summa_type"];
	    }
	}
	export class PlaceRequest {
	    name: string;
	    qty: number;
	    hall_id: number;
	    place_price?: number;
	    place_price_type?: string;
	
	    static createFrom(source: any = {}) {
	        return new PlaceRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.qty = source["qty"];
	        this.hall_id = source["hall_id"];
	        this.place_price = source["place_price"];
	        this.place_price_type = source["place_price_type"];
	    }
	}
	export class PlaceResponse {
	    id: number;
	    name: string;
	    qty: number;
	    place_price?: number;
	    place_price_type?: string;
	    hall_id: number;
	    hall_name?: string;
	    last_order?: OrderShortResponseForPlaces;
	
	    static createFrom(source: any = {}) {
	        return new PlaceResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.qty = source["qty"];
	        this.place_price = source["place_price"];
	        this.place_price_type = source["place_price_type"];
	        this.hall_id = source["hall_id"];
	        this.hall_name = source["hall_name"];
	        this.last_order = this.convertValues(source["last_order"], OrderShortResponseForPlaces);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class RoleResponse {
	    id: number;
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new RoleResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	    }
	}
	
	export class WaiterGlobalSalaryService {
	    waiter_summa?: number;
	    waiter_summa_type: string;
	
	    static createFrom(source: any = {}) {
	        return new WaiterGlobalSalaryService(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.waiter_summa = source["waiter_summa"];
	        this.waiter_summa_type = source["waiter_summa_type"];
	    }
	}
	export class WaiterSalaryResponse {
	    ok: boolean;
	
	    static createFrom(source: any = {}) {
	        return new WaiterSalaryResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.ok = source["ok"];
	    }
	}
	export class WaiterSalaryService {
	    WaiterID: number;
	    amount?: number;
	    amountType: string;
	
	    static createFrom(source: any = {}) {
	        return new WaiterSalaryService(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.WaiterID = source["WaiterID"];
	        this.amount = source["amount"];
	        this.amountType = source["amountType"];
	    }
	}

}

