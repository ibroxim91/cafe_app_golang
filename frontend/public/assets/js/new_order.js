async function initOrderData(placeId, orderId, withYou) {

    let place = await window.go.handlers.PlacesApp.GetPLaceByID(parseInt(placeId));
    console.log(place)
    if (place?.name) {
        document.getElementById('placeName').textContent = place.name

    }
    checkAndLoadOrderData(placeId, orderId, withYou);
    await initOrderPageData();
};


function formatPrice(price) {
    console.log("price ", price)
    if (price === undefined || price === null) {
        return "0";
    }
    return price
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}


function setCategory(categoryId) {
    const catdColls = document.querySelectorAll('.card-col');

    document.querySelectorAll('.category-name').forEach(span => {
        span.classList.remove('text-white');
    });
    if (document.getElementById(categoryId)) {
        document.getElementById(categoryId).classList.add('text-white');
    }

    catdColls.forEach(col => {
        if (categoryId === 'all' || col.getAttribute('data-categoryId') == categoryId) {
            col.style.display = 'block';
        } else {
            col.style.display = 'none';
        }
    });


}
// Cart funksiyalari
let cart = {};



// Bildirish ko'rsatish
// function showNotification(message) {
//     Toastify({
//         text: message,
//         duration: 3000,
//         gravity: 'top',
//         className: "success",
//         position: 'center',
//         close: true,
//     }).showToast();
// }

// OrderId ni tekshirish va ma'lumotlarni yuklash
async function checkAndLoadOrderData(placeId, orderId, withYou) {
    // const orderIdInput = document.getElementById('orderId');
    // const placeIdInput = document.getElementById('placeId');
    // const newOrderInput = document.getElementById('newOrder');
    // if (!orderIdInput || !placeIdInput) {
    //     console.log('OrderId yoki PlaceId input topilmadi');
    //     return;
    // }

    // let orderId = orderIdInput.value;
    // const placeId = placeIdInput.value;
    // const withYou = newOrderInput.value;

    console.log(" place_data ", placeId, orderId, withYou);

    if (placeId) {
        localStorage.setItem('placeId', placeId);
    }
    if (withYou) {
        localStorage.removeItem('placeId', placeId);
        localStorage.setItem('withYou', true);
    } else {
        localStorage.removeItem('withYou');
    }

    // if (orderId == 'None' ) {
    //     orderId = localStorage.getItem('orderId') || null;
    // }

    // console.log('OrderId:', orderId, 'PlaceId:', placeId, "WithYou:", withYou);

    // Agar orderId mavjud bo'lsa, ma'lumotlarni yuklash
    if (orderId && orderId !== 'null' && orderId !== '') {
        try {
            console.log('Order ma\'lumotlarini yuklash boshlandi...');

            const response = [] //await window.go.handlers.OrderApp.GetOrder(parseInt(orderId));
            const orderData = response;

            // console.log('Order ma\'lumotlari yuklandi:', orderData);

            // Ma'lumotlarni localStorage ga saqlash
            localStorage.setItem('currentOrder', JSON.stringify(orderData));
            localStorage.setItem('orderId', orderId);
            localStorage.setItem('placeId', placeId);
            localStorage.setItem('newOrder', false);
            if (orderData.order_type == 'waiter') {
                setServiceType('waiter');
            } else if (orderData.order_type == 'self_service') {
                setServiceType('self_service');
            } else if (orderData.order_type == 'with_you') {
                localStorage.removeItem('placeId');
            }
            if (orderData.waiter) {

                localStorage.setItem('waiterId', orderData.waiter.id);
                // document.getElementById('offisantInfo').style.display = 'flex';
                // document.getElementById('offisantName').textContent = orderData.waiter.first_name + ' ' + orderData.waiter.last_name;
                setWaiter(orderData.waiter.id);
            } else {
                localStorage.setItem('waiterId', null);
                // document.getElementById('offisantInfo').style.display = 'none !important';
                // document.getElementById('offisantName').textContent = '';
                setWaiter(null);
            }

            // Sahifani order ma'lumotlari bilan to'ldirish

            UpdateCartDataFromHtml(orderData, null, update = false, del = false, first_load = true);

            // Toast xabar ko'rsatish
            let msg;
            if (orderData.order_type == 'with_you') {
                msg = `Yakunlanmagan (С собой)  buyurtma topildi`;
            } else {
                msg = `Buyurtma #${orderId} ma'lumotlari yuklandi`;
            }
            // Toastify({
            //     text: msg,
            //     duration: 3000,
            //     gravity: 'top',
            //     className: "success",
            //     position: 'center',
            //     close: true,
            // }).showToast();

        } catch (error) {
            console.error('Order ma\'lumotlarini yuklashda xatolik:', error);
            if (error.response) {
                const errorMessage = error.response.data.detail || 'Noma\'lum xatolik yuz berdi';
                Toastify({
                    text: `Xatolik: ${errorMessage}`,
                    duration: 3000,
                    gravity: 'top',
                    className: "danger",
                    position: 'center',
                    close: true,
                }).showToast();
            }

            localStorage.removeItem('currentOrder');
            localStorage.removeItem('orderId');
            localStorage.setItem('placeId', placeId);
            localStorage.setItem('newOrder', true);
            localStorage.setItem('currentOrder', JSON.stringify({
                items: []
            }));

            UpdateCartDataFromHtml(orderData, null, update = false, del = false, first_load = true);
        }
    } else {
        console.log('OrderId mavjud emas, yangi buyurtma yaratilmoqda');

        // localStorage ni tozalash
        localStorage.removeItem('currentOrder');
        localStorage.removeItem('orderId');

        localStorage.setItem('serviceType', 'self_service');
        // localStorage.removeItem('placeId');
        localStorage.setItem('currentOrder', JSON.stringify({
            items: []
        }));
        localStorage.setItem('newOrder', true);

        UpdateCartDataFromHtml({}, null, update = false, del = false, first_load = true);
        if (localStorage.getItem('placeId')) {
            setServiceType('self_service');
        }
    }
}


// Sahifa yuklanganda
