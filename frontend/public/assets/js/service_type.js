
// const orderId = document.getElementById('orderId').value;

let globalWaiterSumma = 0;
let globalWaiterSummaType = '';

async function getWaiterSumma() {
    const response = await axios.get(`/api/company/company-data`);
    globalWaiterSumma = response.data.waiter_summa;
    globalWaiterSummaType = response.data.waiter_summa_type;
}
getWaiterSumma();

function setServiceType(serviceType, openWaiterModal = false) {
    const serviceTypePetShop = document.getElementById('placeTypePetShop');
    const serviceTypeWaiter = document.getElementById('placeTypeWaiter');
    console.log("serviceType ", serviceType);
    serviceTypePetShop.classList.remove('active');
    serviceTypeWaiter.classList.remove('active');
    if (serviceType == 'self_service') {
        serviceTypePetShop.classList.add('active');
        removeWaiter(localStorage.getItem('orderId'));
    } else if (serviceType == 'waiter') {
        serviceTypeWaiter.classList.add('active');
        if (openWaiterModal) {
            const modal = new bootstrap.Modal(document.getElementById('waiterModal'));
            modal.show();
            setWaiter(localStorage.getItem('waiterId'));
        }
    }

}

function setWaiter(waiterId) {
    const orderId = document.getElementById('orderId').value;
    console.log("waiterId ", waiterId);


    localStorage.setItem("waiterId && orderId", waiterId + " && " + orderId)
    const waiterCards = document.querySelectorAll('.waiter-card');
    waiterCards.forEach(card => {
        if (!waiterId) {
            card.classList.remove('active');
        }
        else {
            if (card.dataset.waiterId == waiterId) {

                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        }
    });

    saveWaiterToServer(waiterId, orderId)

}

async function removeWaiter(orderId) {
    console.log("removeWaiter orderId ", orderId);
    if (!orderId) {
        return;
    }
    const response = await axios.post(`/api/orders/${orderId}/remove-waiter`);
    localStorage.removeItem('waiterId');
    document.getElementById('waiterFee').textContent = '0 so\'m';
    document.getElementById('waiterFeeContainer').style.display = 'none';
    const waiterCards = document.querySelectorAll('.waiter-card');
    waiterCards.forEach(card => {
        card.classList.remove('active');
    });
    localStorage.removeItem('waiterId')
}

async function saveWaiterToServer(waiterId, orderId) {
    console.log("saveWaiterToServer waiterId ", waiterId, " orderId ", orderId);
    if (!waiterId) {
        return;
    }
    if (!orderId) {
        Toastify({
            text: 'Buyurtma uchun ovqatlar tanlanmagan!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        localStorage.removeItem("waiterId");
        setServiceType("self_service");
        return;
    }
    const response = await axios.post(`/api/orders/${orderId}/set-waiter/${waiterId}`, {
        waiter_id: waiterId
    });
    localStorage.setItem('waiterId', waiterId);
    updateWaiterFee(response.data);
    console.log("response ", response);
    bootstrap.Modal.getOrCreateInstance(document.getElementById('waiterModal')).hide();
    // document.getElementById('offisantInfo').style.display = 'flex';
    // document.getElementById('offisantName').textContent = response.data.waiter.first_name + ' ' + response.data.waiter.last_name;
}

function updateWaiterFee(order) {
    if (order.waiter_fee) {
        document.getElementById('waiterFee').textContent = formatWithSpace(order.waiter_fee.toFixed(0)) + ' so\'m';
        document.getElementById('waiterFeeContainer').style.display = 'block';
    } else {
        document.getElementById('waiterFee').textContent = '0 so\'m';
        document.getElementById('waiterFeeContainer').style.display = 'none';
    }
}

function formatWithSpace(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function CloseWaiterModal() {

    setWaiter(localStorage.getItem('waiterId'));
}
