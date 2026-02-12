function isCartChanged(newCartData) {
    let lastCartData = localStorage.getItem('lastSyncedCart');
    if (!lastCartData) {
        return true; // birinchi marta bo‘lsa jo‘natish kerak
    }
    lastCartData = JSON.parse(lastCartData);
    return JSON.stringify(lastCartData) !== JSON.stringify(newCartData);
}

async function sendCartDataToServer(cartData, item, update = false, del = false, clearCart = false) {


    // console.log("cartData from sendCartDataToServer ");
    let placeId = localStorage.getItem('placeId');
    let orderId = localStorage.getItem('orderId');
    let withYou = localStorage.getItem('withYou');
    // console.log("placeId  from sendCartDataToServer ", placeId)
    // console.log("orderId  from sendCartDataToServer ", orderId)
    // console.log("withYou  from sendCartDataToServer ", withYou)

    let orderType = "waiter";
    if (localStorage.getItem('serviceType') == "waiter") {
        orderType = "waiter";
    } else if (localStorage.getItem('serviceType') == "self_service") {
        orderType = "self_service";
    } else {
        orderType = "with_you";
    }

    if (withYou) {
        orderType = "with_you";
    }

    if (orderId == null) {

        let orderData = {
            place_id: parseInt(placeId),
            items: cartData.items,
            order_type: orderType
        };


        // console.log("orderData from sendCartDataToServer ", orderData);
        let response = await window.go.handlers.OrderApp.CreateOrder(orderData);
        console.log("response from sendCartDataToServer ", response);
        orderId = response.id;
        updateWaiterFee(response);
        // console.log("orderId from Server ", orderId);
        document.getElementById('orderId').value = orderId;
        localStorage.setItem('orderId', orderId);
        document.getElementById('confirmOrderButton').href = '/order-detail/' + orderId;
        localStorage.setItem('newOrder', true);

    } else {
        console.log("placeId and orderId are null ", item);
        // send cart data to server for existing order
        let orderData = {
            place_id: placeId,
            item: {
                food_id: item.food_id,
                weight_type: item.weight_type,
                quantity: item.quantity,
                price: item.price
            },
            delete: del,
            order_type: orderType
        };
        console.log("send cart data to server for existing order");
        let response = await axios.put(`/api/orders/${orderId}`, orderData);
        updateWaiterFee(response.data);
        if (response.data.message == "Order not found") {

            localStorage.removeItem('orderId');
            document.getElementById('confirmOrderButton').href = '#';
            document.getElementById('confirmOrderButtonIcon').classList.remove('fa-check');
            document.getElementById('confirmOrderButtonIcon').classList.add('fa-hourglass');



        }
        // console.log("response from sendCartDataToServer ", response);
    }
}

function formatPrice(price) {
    if (price === undefined || price === null) {
        return "0";
    }
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function UpdateCartDataFromHtml(cartData, item, update = false, del = false, first_load = false) {

    cartData = loadCartDataFromLocalStorage();
    let placeId = localStorage.getItem('placeId');


    let totalSumma = 0;
    let totalQuantity = 0;
    let cardContainer = document.getElementById('cartItems');
    if (cartData?.items?.length > 0) {
        cardContainer.innerHTML = '';

        document.getElementById('confirmOrderButton').disabled = false;
        document.getElementById('confirmOrderButton').href = '/order-detail/' + localStorage.getItem('orderId');
        document.getElementById('confirmOrderButtonIcon').classList.add('fa-check');
        document.getElementById('confirmOrderButtonIcon').classList.remove('fa-spinner');
        document.getElementById('confirmOrderButtonIcon').classList.remove('fa-spin');
        // if(cartData?.place?.name && cartData?.place?.hall_name){
        // document.getElementById('placeName').innerHTML = cartData?.place?.name + ' (' + cartData?.place?.hall_name + ')';
        // }else{
        //     document.getElementById('placeName').innerHTML = '';
        // }
        cartData.items.forEach(item => {
            let weightType = item.weight_type;
            let price;
            if (item.weight_type == 'pors') {
                price = item.price;
                totalSumma += item.price * item.quantity;
            } else {
                price = item.food.price_kg;
                totalSumma += price * item.quantity;
            }
            totalQuantity++;




            let card = `    <div class="cart-item border-bottom py-1" id="item-${item.food_id}"
                    data-food-name="${item.food.name}"  data-food-price="${item.food.price}" data-food-price-kg="${item.food.price_kg}" 
                    data-food-weight-type="${item.weight_type}"
                     data-food-quantity="${item.quantity}" data-food-total="${price * item.quantity}">
                            <div class="d-flex justify-content-between align-items-start" >
                                <div class="flex-grow-1" onclick="openCartItemModal(${item.food_id})">
                                    <h6 class="mb-0">${item.food.name}</h6>
                                    <p class="text-muted mb-0">${formatPrice(price)} <small>so'm </small> </p>
                                    </div>
                                    <div class="d-flex align-items-center">
                                        <button class="btn btn-sm btn-outline-danger me-2 quantity-control-button" onclick="controlItemQuantity(${item.food_id}, 1, 'remove')">
                                            <i class="fas fa-minus"></i>
                                        </button>
                                        <span class="quantity-display mx-2 ">
                                        ${item.quantity}
                                        <br>
                                            <span class="small">${weightType == 'pors' ? 'dona' : 'kg'}</span>
                                        
                                        </span>
                                        <button class="btn btn-sm btn-outline-success me-2 quantity-control-button" onclick="controlItemQuantity(${item.food_id}, 1, 'add')">
                                            <i class="fas fa-plus"></i>
                                        </button>
                                  <!--  <button class="btn btn-sm btn-outline-danger" onclick="removeCartItem(${item.food_id})">
                                        <i class="fas fa-trash"></i>
                                    </button> -->
                                </div>
                            </div>
                            <div class="text-end ">
                                <span class="text-success">Jami: ${formatPrice(price * item.quantity)} so'm</span>
                            </div>
                        </div>`

            cardContainer.innerHTML += card;
        });


    } else {
        cardContainer.innerHTML = '';
        document.getElementById('confirmOrderButton').disabled = true;
        document.getElementById('confirmOrderButton').href = '#';
        document.getElementById('confirmOrderButtonIcon').classList.remove('fa-check');
        document.getElementById('confirmOrderButtonIcon').classList.add('fa-hourglass');
    }

    document.getElementById('totalQuantity').innerHTML = totalQuantity + ' ta';
    document.getElementById('totalSumma').innerHTML = totalSumma.toLocaleString() + ' so\'m';
    // document.getElementById('totalXizmat').innerHTML = (totalSumma * 0.1).toLocaleString() + ' so\'m';
    if (first_load == false) {

        let clearCart;
        if (cartData?.items?.length == 0) {
            clearCart = true;
        } else {
            clearCart = false;
        }
        sendCartDataToServer(cartData, item, update = update, del = del, clearCart = clearCart);
    }

}

function loadCartDataFromLocalStorage() {
    let cartData = localStorage.getItem('currentOrder');
    if (cartData) {
        cartData = JSON.parse(cartData);
        return cartData;
    }
}

function saveCartDataToLocalStorage(cartData) {
    localStorage.setItem('currentOrder', JSON.stringify(cartData));
}


function addToCart(productId, productName, price, price_kg, weight_type) {
    console.log(productId, productName, price);
    let cartData = loadCartDataFromLocalStorage();
    console.log("cartData ", typeof cartData);
    console.log("cartData ", cartData);
    let match = null;
    if (cartData) {
        cartData.items.forEach(item => {
            if (item.food_id == productId) {
                console.log("item topildi", item);
                item.quantity = parseInt(item.quantity) + 1;
                // showNotification(`${productName} cart ga qo'shildi!`);
                saveCartDataToLocalStorage(cartData);
                UpdateCartDataFromHtml(cartData, item, update = true);
                match = true;
                return;
            }
        });
        if (!match) {
            let item = {
                food_id: productId, quantity: 1, price: price,
                food: { name: productName, price: price, price_kg: price_kg }, weight_type: weight_type
            }
            cartData.items.push(item);
            console.log("item topilmadi yangi  qo'shildi");
            // showNotification(`${productName} tanlangan taomlarga qo'shildi!`);
            saveCartDataToLocalStorage(cartData);
            UpdateCartDataFromHtml(cartData, item);
            return;
        }
    } else {
        cartData = { items: [] };
    }
}

function removeCartItem(foodId) {
    let cartData = loadCartDataFromLocalStorage();
    let item = cartData.items.find(item => item.food_id == foodId);
    cartData.items = cartData.items.filter(item => item.food_id != foodId);
    console.log("item  delete delete", item);
    saveCartDataToLocalStorage(cartData);
    UpdateCartDataFromHtml(cartData, item, update = false, del = true, first_load = false);
    // showNotification(`${item.food.name} tanlangan taomlardan o'chirildi!`);
}

function controlItemQuantity(foodId, qty, operand) {
    let cartData = loadCartDataFromLocalStorage();
    if (cartData) {
        cartData.items.forEach(item => {
            if (item.food_id == foodId) {

                if (operand == 'add') {
                    item.quantity = parseInt(item.quantity) + 1;
                } else {
                    if (item.quantity > 1) {

                        item.quantity = parseInt(item.quantity) - 1;
                    } else {
                        removeCartItem(foodId)
                        return;
                    }

                }
                // showNotification(`${item.food.name} cart ga qo'shildi!`);
                saveCartDataToLocalStorage(cartData);
                UpdateCartDataFromHtml(cartData, item, update = true, del = false, first_load = false);
                return;
            }
        });

    }
}

function deleteCartItem() {
    let itemId = document.getElementById('deleteCartItemButton').getAttribute('data-item-id');
    removeCartItem(itemId);
}


function openCartItemModal(id) {

    let item = document.getElementById(`item-${id}`);
    let name = item.dataset.foodName;
    let price = item.dataset.foodPrice;
    let quantity = item.dataset.foodQuantity;
    let total = item.dataset.foodTotal;
    let price_kg = item.dataset.foodPriceKg;
    let weightType = item.dataset.foodWeightType;

    document.getElementById('deleteCartItemButton').setAttribute('data-item-id', id);

    // currentCartItem-ni to'ldirish
    localStorage.setItem('lastFoodId', id);
    localStorage.setItem('price', price);
    localStorage.setItem('price_kg', price_kg);
    localStorage.setItem('quantity', quantity);
    localStorage.setItem('weightType', weightType);

    if (price_kg == '0') {
        document.getElementById('modalWeightType').style.display = 'none';
        localStorage.setItem('weightType', 'pors');
    } else {
        document.getElementById('modalWeightType').style.display = 'block';
        localStorage.setItem('weightType', 'kg');
    }
    setWeightType(weightType);

    const modalElement = document.getElementById('cartItemModal');
    if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
    } else {
        console.log('Modal 1 element topilmadi');
    }
    // Modal elementlarini to'ldirish
    const modalFoodName = document.getElementById('modalFoodName');
    const modalFoodPrice = document.getElementById('modalFoodPrice');
    const modalQuantity = document.getElementById('modalQuantity');
    const modalTotalPrice = document.getElementById('modalTotalPrice');
    const modalQuantityType = document.getElementById('modalQuantityType');




    if (modalFoodName && modalFoodPrice && modalQuantity && modalTotalPrice) {
        modalFoodName.textContent = name;
        modalFoodPrice.textContent = price.toLocaleString() + " so'm";
        modalQuantity.value = quantity;
        modalTotalPrice.textContent = total.toLocaleString() + " so'm";
        // modalDiscount.value = '';
        // modalDiscountAmount.textContent = '0 so\'m';
        modalQuantityType.textContent = weightType == 'pors' ? 'dona' : 'kg';

        // Bootstrap modalini ochish

    } else {
        console.log('Modal element topilmadi');
    }
}
