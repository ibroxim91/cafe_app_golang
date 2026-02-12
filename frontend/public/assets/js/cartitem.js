

function selectTarget(target) {
    localStorage.setItem('selectTarget', target);
}

function setTotalPrice() {
    const totalPrice = getFoodTotalPrice();
    document.getElementById('modalTotalPrice').textContent = totalPrice.toLocaleString() + " so'm";
}

function getFoodTotalPrice() {
    const foodId = localStorage.getItem('lastFoodId');
    const weightType = localStorage.getItem('weightType');
    const quantity = localStorage.getItem('quantity');
    const price = localStorage.getItem('price');
    const price_kg = localStorage.getItem('price_kg');

    // console.log("price ", price);
    // console.log("price_kg ", price_kg);
    // console.log("quantity ", quantity);
    // console.log("weightType ", weightType);
    // console.log("foodId ", foodId);

    if (weightType == 'pors') {
        return price * quantity;
    } else {
        return price_kg * quantity;
    }

}

const quantityInput = document.getElementById('modalQuantity');

function deleteLastDigit() {
    const currentValue = quantityInput.value;
    if (currentValue.length > 1) {
        quantityInput.value = currentValue.slice(0, -1);
    } else {

        quantityInput.value = '';

    }
    localStorage.setItem('quantity', quantityInput.value);
    setTotalPrice();
}

function clearNumPad() {
    quantityInput.value = '0';
    localStorage.setItem('quantity', quantityInput.value);
    setTotalPrice();

}


function addToNumPad(digit) {
    console.log("digit ", digit);
    const weightType = localStorage.getItem('weightType');

    let currentValue = quantityInput.value || "";
    if (currentValue == '0' && digit == '0') {
        return;
    }
    // KG uchun maxsus mantiq
    if (weightType === 'kg') {
        // Boshlanishida "." qo'yilmasin
        if (!currentValue && digit === ".") {
            return;
        }

        // "." faqat 1 marta bo'lishi kerak
        if (digit === "." && currentValue.includes(".")) {
            return;
        }

        // Agar currentValue '0' bo'lsa va digit raqam bo'lsa (0 dan tashqari)
        if (currentValue === '0' && digit !== '.' && digit !== '0') {
            currentValue = '';
        }

        const newValue = currentValue + digit;

        // "." dan keyin 3 tagacha raqam bo'lishi kerak
        if (newValue.includes(".")) {
            const parts = newValue.split(".");
            if (parts.length > 2) {
                return; // Bir nechta "." bo'lmasligi kerak
            }
            // "." dan keyin 3 tagacha raqam
            if (parts[1] && parts[1].length > 3) {
                return;
            }
        }

        // Regex: kg uchun - 0 bilan boshlash imkoni bor, nuqta va 3 tagacha raqam
        const regex = /^(0|[1-9]\d*)(\.\d{0,3})?$/;

        // if (!regex.test(newValue)) {
        //     console.log("noto'g'ri format");
        //     return; // noto'g'ri format
        // }

        quantityInput.value = newValue;
        localStorage.setItem('quantity', newValue);
        setTotalPrice();
        return;
    }

    // PORS uchun eski mantiq
    // Boshlanishida "." qo'yilmasin
    if (!currentValue && digit === ".") {
        return;
    }

    // "." faqat 1 marta bo'lishi kerak
    if (digit === "." && currentValue.includes(".")) {
        return;
    }

    // Yangi qiymatni hosil qilish
    if (currentValue == '0' || currentValue.length == 3) {
        currentValue = '';
    }
    const newValue = currentValue + digit;

    // Regex: faqat 1-2 raqam, optional . va undan keyin faqat 1 raqam
    const regex = /^(?:[1-9]\d{0,1}|0)(?:\.\d{0,1})?$/;

    if (!regex.test(newValue)) {
        console.log("noto'g'ri format");
        return; // noto'g'ri format
    }

    quantityInput.value = newValue;
    localStorage.setItem('quantity', newValue);
    setTotalPrice();
}

function setWeightType(type) {
    const price_kg = localStorage.getItem('price_kg');
    const price = localStorage.getItem('price');
    localStorage.setItem('weightType', type);
    console.log("setWeightType 90 price_kg ", price_kg);
    console.log("setWeightType 90 price ", price);
    console.log("setWeightType 90 type ", type);
    if (type == 'pors') {
        document.getElementById('modalWeightTypePors').classList.add('active');
        document.getElementById('modalWeightTypeKg').classList.remove('active');
        document.getElementById('modalQuantityType').textContent = 'dona';
        document.getElementById('modalFoodPrice').textContent = price.toLocaleString() + " so'm";
        // document.getElementById('modalSummaContainer').style.display = 'none';
    } else {
        document.getElementById('modalQuantityType').textContent = 'kg';
        document.getElementById('modalWeightTypePors').classList.remove('active');
        document.getElementById('modalWeightTypeKg').classList.add('active');
        document.getElementById('modalFoodPrice').textContent = price_kg.toLocaleString() + " so'm";
        // document.getElementById('modalSummaContainer').style.display = 'block';

    }
    setTotalPrice();
}

function saveCartItemChanges() {
    const foodId = localStorage.getItem('lastFoodId');
    const weightType = localStorage.getItem('weightType');
    const quantity = localStorage.getItem('quantity');
    const price = localStorage.getItem('price');
    const price_kg = localStorage.getItem('price_kg');

    if (quantity == 0) {
        Toastify({
            text: 'Taom miqdori 0 bo\'lmasligi kerak!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    } else {


        let cartData = loadCartDataFromLocalStorage();
        let cartItem = null;
        cartData.items.forEach(item => {
            if (item.food_id == foodId) {
                item.weight_type = weightType;
                item.quantity = quantity;
                item.price = price;
                item.price_kg = price_kg;
                cartItem = item;
                return;

            }
        });
        saveCartDataToLocalStorage(cartData);
        UpdateCartDataFromHtml(cartData, cartItem, update = true, del = false, firstLoad = false);
        setTotalPrice();
        document.getElementById('modalCloseButton').click();
    }
}