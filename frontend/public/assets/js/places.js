// Places sahifasi JavaScript fayli
function initPlaces() {
    console.log('Places sahifasi yuklandi');

    // Sahifa yuklanganda joylarni yuklash
    loadAllPlaces();

    // Joy kartochkalari click event
    document.addEventListener('click', function (e) {
        if (e.target.closest('.place-card')) {
            const card = e.target.closest('.place-card');
            const placeId = card.dataset.placeId;
            const placeName = card.querySelector('.card-title').textContent;
            const placeHall = card.querySelector('.text-muted').textContent;
            const placeCapacity = parseInt(card.querySelector('.text-success').textContent);

            const placeHallId = card.getAttribute('data-hall-id');
            const placePrice = card.getAttribute('data-price');
            const placePriceType = card.getAttribute('data-price-type');
            openPlaceEditModal(placeId, placeName, placeHall, placeCapacity, placeHallId, placePrice, placePriceType);
        }
    });
};

// Barcha joylarni olish va HTML ga joylashtirish
async function loadAllPlaces() {
    try {
        const response = await window.go.handlers.PlacesApp.GetPlaces();
        console.log('Joylar yuklandi:', response);

        // Joylarni HTML ga joylashtirish
        renderPlaces(response);

        // Statistika yangilash
        updateFilteredStats();

        return response;
    } catch (error) {
        console.error('Joylarni yuklashda xatolik:', error);

        // Xatolik bo'lsa, standart joylarni ko'rsatish
        const defaultPlaces = [
            { id: 1, name: 'Stol 1', hall: 'Asosiy zal', capacity: 4, icon: 'chair' },
            { id: 2, name: 'Stol 2', hall: 'Asosiy zal', capacity: 6, icon: 'chair' },
            { id: 3, name: 'VIP 1', hall: 'VIP zal', capacity: 2, icon: 'chair' },
            { id: 4, name: 'Terrasa 1', hall: 'Terrasa', capacity: 4, icon: 'chair' },
            { id: 5, name: 'Premium 1', hall: 'Premium zal', capacity: 8, icon: 'chair' },
            { id: 6, name: 'Katta 1', hall: 'Katta zal', capacity: 12, icon: 'chair' }
        ];

        renderPlaces([]);

        // Statistika yangilash
        updateFilteredStats();

        return defaultPlaces;
    }
}

// Joylarni HTML ga joylashtirish
function renderPlaces(places) {
    const placesContainer = document.getElementById('placesContainer');

    if (!placesContainer) {
        console.error('Joylar container topilmadi');
        return;
    }

    // Container ni tozalash
    placesContainer.innerHTML = '';

    // Har bir joy uchun card yaratish
    places.forEach(place => {
        const placeCard = createPlaceCard(place);
        placesContainer.appendChild(placeCard);
    });

    console.log(`${places.length} ta joy HTML ga joylashtirildi`);
}

// Joy card yaratish
function createPlaceCard(place) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-3';

    const card = document.createElement('div');
    card.className = 'card h-100 place-card border';
    card.style.cursor = 'pointer';
    card.dataset.placeId = place.id;
    card.setAttribute('data-hall-id', place.hall_id || place.hall); // hall_id yoki hall nomini saqlash
    if (typeof place.place_price !== 'undefined') {
        card.setAttribute('data-price', place.place_price ?? '');
    }
    if (typeof place.place_price_type !== 'undefined') {
        card.setAttribute('data-price-type', place.place_price_type ?? '');
    }

    // Icon va rangni belgilash
    const iconClass = getPlaceIconClass(place.icon);

    // Zal rangini olish (hallColorMap dan)
    const hallId = place.hall_id || place.hall;
    let hallColor = '#007bff'; // Default rang

    if (window.hallColorMap && window.hallColorMap[hallId]) {
        hallColor = window.hallColorMap[hallId];
    } else {
        // Agar zal rang topilmasa, random rang generatsiya qilish
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
            '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
            '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2',
            '#A9DFBF', '#F9E79F', '#AED6F1', '#D5DBDB', '#FADBD8'
        ];
        hallColor = colors[Math.floor(Math.random() * colors.length)];

        // Global hallColorMap ga saqlash
        if (!window.hallColorMap) {
            window.hallColorMap = {};
        }
        window.hallColorMap[hallId] = hallColor;
    }
    let price = place?.place_price != 0 && place?.place_price != null ? place?.place_price : ''
    let pricetype = place?.place_price_type != 0 && place?.place_price_type != null ? place?.place_price_type : ''
    console.log(pricetype, price);
    if (pricetype === 'percentage' && price != 0 && price != '') {
        pricetype = "%"
    } else if (pricetype === 'amount' && price != 0 && price != '') {
        pricetype = "so'm"
    } else {
        pricetype = ''
    }

    card.innerHTML = `
        <div class="card-body text-center p-2">
            <div class="text-white d-flex align-items-center
             justify-content-between mb-3" >
                <span class=" rounded-circle" style="width: 35px; height: 35px; background-color: ${hallColor};">
                    <i class="mt-1 fas fa-${iconClass}" style="font-size: 1.5rem; !important"></i>
                    </span>
                    <h6 class="card-title-1 mb-1 text-danger text-bold fw-bold">${price} ${pricetype}</h6>
                <h4 class="card-title mb-1 text-dark text-bold fw-bold">${place.name}</h4>
            </div>
            <div class="text-white d-flex align-items-center
             justify-content-between mb-1" >
                <p class="text-muted mb-1">${place.hall_name}</p>
                <p class="text-success fw-bold mb-1">${place.qty} kishilik</p>
                
            </div>
        </div>
    `;

    col.appendChild(card);
    return col;
}

// Joy icon class ni belgilash
function getPlaceIconClass(icon) {
    const iconMap = {
        'chair': 'chair',
        'users': 'users',
        'couch': 'couch',
        'bed': 'bed',
        'table': 'table'
    };
    return iconMap[icon] || 'chair';
}

// Joy background rangini belgilash
function getPlaceBgClass(hall) {
    const bgMap = {
        'Asosiy zal': 'bg-primary',
        'VIP zal': 'bg-warning',
        'Terrasa': 'bg-success',
        'Premium zal': 'bg-danger',
        'Katta zal': 'bg-info',
        'Koridor': 'bg-secondary'
    };
    return bgMap[hall] || 'bg-primary';
}

// Joy tahrirlash modalini ochish
function openPlaceEditModal(id, name, hall, capacity, hallId, price, priceType) {
    console.log('Joy modal ochildi:', id, name, hall, capacity, hallId, price, priceType);

    document.getElementById('editPlaceId').value = id;
    document.getElementById('editPlaceName').value = name;
    document.getElementById('editPlaceHall').value = hallId || hall; // hall_id yoki hall nomini o'rnatish
    document.getElementById('editPlaceCapacity').value = capacity;

    // To'lov turi UI ni sozlash
    const freeBtn = document.getElementById('editFreePaymentBtn');
    const paidBtn = document.getElementById('editPaidPaymentBtn');
    const hiddenDiv = document.querySelector('.edit-hidden-div');
    const priceInput = document.getElementById('editPlacePrice');
    const priceTypeSelect = document.getElementById('editPlacePriceType');

    if (freeBtn && paidBtn && hiddenDiv && priceInput && priceTypeSelect) {
        // reset active
        freeBtn.classList.remove('active');
        paidBtn.classList.remove('active');

        const numericPrice = parseFloat(price);
        const hasPaid = price && !isNaN(numericPrice) && numericPrice > 0;
        if (hasPaid) {
            paidBtn.classList.add('active');
            hiddenDiv.style.display = 'flex';
            priceInput.value = numericPrice;
            priceTypeSelect.value = priceType || 'percentage';
        } else {
            freeBtn.classList.add('active');
            hiddenDiv.style.display = 'none';
            priceInput.value = '';
            priceTypeSelect.value = 'percentage';
        }

        // Click listeners (idempotent qo'shishdan saqlanish uchun bir martalik)
        if (!freeBtn.dataset.bound) {
            freeBtn.addEventListener('click', function () {
                freeBtn.classList.add('active');
                paidBtn.classList.remove('active');
                hiddenDiv.style.display = 'none';
                priceInput.value = '';
                priceTypeSelect.value = 'percentage';
            });
            freeBtn.dataset.bound = '1';
        }
        if (!paidBtn.dataset.bound) {
            paidBtn.addEventListener('click', function () {
                paidBtn.classList.add('active');
                freeBtn.classList.remove('active');
                hiddenDiv.style.display = 'flex';
            });
            paidBtn.dataset.bound = '1';
        }
    }

    const modal = new bootstrap.Modal(document.getElementById('placeEditModal'));
    modal.show();
}

// Joy o'zgarishlarini saqlash
async function savePlaceChanges() {
    const placeId = document.getElementById('editPlaceId').value;
    const placeName = document.getElementById('editPlaceName').value;
    const placeHall = document.getElementById('editPlaceHall').value;
    const placeCapacity = document.getElementById('editPlaceCapacity').value;
    const placeIcon = null;

    // Edit modal to'lov ma'lumotlarini olish
    const freeBtn = document.getElementById('editFreePaymentBtn');
    const paidBtn = document.getElementById('editPaidPaymentBtn');
    const priceInput = document.getElementById('editPlacePrice');
    const priceTypeSelect = document.getElementById('editPlacePriceType');

    if (!placeName || !placeHall || !placeCapacity) {
        Toastify({
            text: 'Iltimos, barcha maydonlarni to\'ldiring!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    try {
        // API orqali joyni yangilash
        const placeData = {
            name: placeName,
            hall_id: parseInt(placeHall), // hall_id sifatida yuborish
            qty: parseInt(placeCapacity),
            icon: placeIcon
        };

        // To'lov maydonlarini biriktirish
        if (paidBtn && paidBtn.classList.contains('active')) {
            placeData.place_price = parseFloat(priceInput.value) || 0.0;
            placeData.place_price_type = priceTypeSelect.value || 'percentage';
        } else {
            placeData.place_price = 0.0;
            placeData.place_price_type = null;
        }

        const response = await window.go.handlers.PlacesApp.UpdatePlace(parseInt(placeId), placeData);

        console.log('Joy saqlandi:', response.data);
        Toastify({
            text: `"${placeName}" joy muvaffaqiyatli saqlandi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const modal = bootstrap.Modal.getInstance(document.getElementById('placeEditModal'));
        modal.hide();

        // Joylar ro'yxatini yangilash
        await refreshPlacesList();

    } catch (error) {
        console.error('Joy saqlashda xatolik:', error);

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
        } else {
            Toastify({
                text: 'Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.',
                duration: 3000,
                gravity: 'top',
                className: "danger",
                position: 'center',
                close: true,
            }).showToast();
        }
    }
}

// Joyni o'chirish
// Joyni o'chirish
async function deletePlace() {
    const confirmButton = document.getElementById('confirmPlaceDeleteBtn');
    const confirmCheckbox = document.getElementById('confirmPlaceDeleteCheckbox');
    const placeId = confirmButton?.dataset.placeId || document.getElementById('editPlaceId').value;
    const placeName = confirmButton?.dataset.placeName || document.getElementById('editPlaceName').value;

    if (confirmCheckbox && !confirmCheckbox.checked) {
        Toastify({
            text: 'Iltimos, avval o\'chirishni tasdiqlovchi katakni belgilang.',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    try {
        const response = await window.go.handlers.PlacesApp.DeletePlace(parseInt(placeId));
        console.log('Joy o\'chirildi:', response);
        Toastify({
            text: `"${placeName}" joy muvaffaqiyatli o'chirildi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();



        const confirmModal = bootstrap.Modal.getInstance(document.getElementById('placeDeleteConfirmModal'));
        if (confirmModal) {
            confirmModal.hide();
        }

        const editModal = bootstrap.Modal.getInstance(document.getElementById('placeEditModal'));
        if (editModal) {
            editModal.hide();
        }

        await refreshPlacesList();
    } catch (error) {
        console.error('Joy o\'chirishda xatolik:', error);
        Toastify({
            text: `Xatolik: ${error.response.data.detail || 'Noma\'lum xatolik yuz berdi'}`,
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
    }
}


// Yangi joy qo'shish
async function addNewPlace() {
    const placeName = document.getElementById('placeName').value.trim();
    const placeHall = document.getElementById('placeHall').value;
    const placeCapacity = parseInt(document.getElementById('placeCapacity').value) || 0;
    const placeIcon = null;
    const placePrice = parseFloat(document.getElementById('placePrice').value) || 0.0;
    const placePriceType = document.getElementById('placePriceType').value || "percentage";

    if (!placeName || !placeHall || !placeCapacity) {
        Toastify({
            text: 'Iltimos, barcha maydonlarni to\'ldiring!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    try {
        const placeData = {
            name: placeName,
            hall_id: parseInt(placeHall), // hall_id sifatida yuborish
            qty: placeCapacity,
            icon: placeIcon || 'chair',
            place_price: placePrice,
            place_price_type: placePriceType
        };

        const response = await window.go.handlers.PlacesApp.CreatePlace(placeData);

        console.log('Yangi joy qo\'shildi:', response.data);
        Toastify({
            text: `"${placeName}" joy muvaffaqiyatli qo'shildi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        // Modalni yopish
        const modal = bootstrap.Modal.getInstance(document.getElementById('addPlaceModal'));
        modal.hide();

        // Formani tozalash
        document.getElementById('addPlaceForm').reset();

        // Joylar ro'yxatini yangilash
        await refreshPlacesList();

    } catch (error) {
        console.error('Joy qo\'shishda xatolik:', error);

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
        } else {
            Toastify({
                text: 'Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.',
                duration: 3000,
                gravity: 'top',
                className: "danger",
                position: 'center',
                close: true,
            }).showToast();
        }
    }
}

// Joylar ro'yxatini yangilash
async function refreshPlacesList() {
    await loadAllPlaces();
}

// CSV fayl import qilish
function handleCSVImport(file) {
    if (file) {
        importPlacesFromCSV(file);
    }
}

// Namuna CSV yuklab olish
function downloadSampleCSV() {
    const sampleData = 'Joy nomi,Zal,Sig\'imi\nStol 1,Asosiy zal,4\nVIP 1,VIP zal,2\nTerrasa 1,Terrasa,6';
    const blob = new Blob([sampleData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'namuna_joylar.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Joylarni hall bo'yicha filtrlash
function filterPlacesByHall(hallId) {
    const placeCards = document.querySelectorAll('.place-card');
    if (hallId === 'all') {
        placeCards.forEach(card => {
            card.closest('.col-md-6').style.display = 'block';
        });
        return;
    }
    placeCards.forEach(card => {
        const cardHallId = card.getAttribute('data-hall-id');

        if (hallId === 'all' || cardHallId === hallId.toString()) {
            card.closest('.col-md-6').style.display = 'block';
        } else {
            card.closest('.col-md-6').style.display = 'none';
        }
    });

    // Filtr tugagandan keyin statistika yangilash
    updateFilteredStats();
}

// Filtrlangan statistika yangilash
function updateFilteredStats() {
    const visiblePlaces = document.querySelectorAll('.place-card:not([style*="display: none"])');
    const stats = {
        total: visiblePlaces.length,
        byHall: {},
        totalCapacity: 0
    };

    visiblePlaces.forEach(card => {
        const hall = card.querySelector('.text-muted').textContent;
        const capacity = parseInt(card.querySelector('.text-success').textContent);

        stats.byHall[hall] = (stats.byHall[hall] || 0) + 1;
        stats.totalCapacity += capacity;
    });

    // Statistika ko'rsatish
    const totalPlacesElement = document.getElementById('totalPlaces');
    const totalCapacityElement = document.getElementById('totalCapacity');
    const hallStatsContainer = document.getElementById('hallStats');

    if (totalPlacesElement) totalPlacesElement.textContent = stats.total;
    if (totalCapacityElement) totalCapacityElement.textContent = stats.totalCapacity;

    if (hallStatsContainer) {
        hallStatsContainer.innerHTML = '';

        Object.entries(stats.byHall).forEach(([hall, count]) => {
            const hallStat = document.createElement('div');
            hallStat.className = 'd-flex justify-content-between mb-2';
            hallStat.innerHTML = `
                <span>${hall}:</span>
                <span class="badge bg-primary">${count}</span>
            `;
            hallStatsContainer.appendChild(hallStat);
        });
    }
}

// Joylarni qidirish
function searchPlaces(searchTerm) {
    const placeCards = document.querySelectorAll('.place-card');

    placeCards.forEach(card => {
        const placeName = card.querySelector('.card-title').textContent.toLowerCase();
        const placeHall = card.querySelector('.text-muted').textContent.toLowerCase();

        if (placeName.includes(searchTerm.toLowerCase()) ||
            placeHall.includes(searchTerm.toLowerCase())) {
            card.closest('.col-md-6').style.display = 'block';
        } else {
            card.closest('.col-md-6').style.display = 'none';
        }
    });

    // Qidiruv tugagandan keyin statistika yangilash
    updateFilteredStats();
}

// Joylarni sig'im bo'yicha saralash
function sortPlacesByCapacity(direction = 'asc') {
    const placesContainer = document.getElementById('placesContainer');
    const placeCols = Array.from(placesContainer.children);

    placeCols.sort((a, b) => {
        const capacityA = parseInt(a.querySelector('.text-success').textContent);
        const capacityB = parseInt(b.querySelector('.text-success').textContent);

        if (direction === 'asc') {
            return capacityA - capacityB;
        } else {
            return capacityB - capacityA;
        }
    });

    // Saralangan elementlarni qayta joylashtirish
    placeCols.forEach(col => {
        placesContainer.appendChild(col);
    });

    // Saralash tugagandan keyin statistika yangilash
    updateFilteredStats();
}

// Joylarni export qilish (CSV format)
function exportPlacesToCSV() {
    const placeCards = document.querySelectorAll('.place-card');
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Joy nomi,Zal,Sig\'imi\n';

    placeCards.forEach(card => {
        const name = card.querySelector('.card-title').textContent;
        const hall = card.querySelector('.text-muted').textContent;
        const capacity = card.querySelector('.text-success').textContent;

        csvContent += `${name},${hall},${capacity}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'joylar_ro\'yxati.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Joylarni import qilish (CSV format)
function importPlacesFromCSV(file) {
    const reader = new FileReader();

    reader.onload = function (e) {
        const csv = e.target.result;
        const lines = csv.split('\n');

        // Birinchi qatorni o'tkazib yuborish (header)
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].split(',');
            if (line.length >= 3) {
                const placeData = {
                    name: line[0].trim(),
                    hall: line[1].trim(),
                    capacity: parseInt(line[2].trim()) || 1,
                    icon: 'chair'
                };

                // Joyni qo'shish
                addPlaceFromImport(placeData);
            }
        }

        Toastify({
            text: 'CSV fayl muvaffaqiyatli import qilindi!',
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();
    };

    reader.readAsText(file);
}

// Import qilingan joyni qo'shish
async function addPlaceFromImport(placeData) {
    try {
        await axios.post('/api/places/', placeData);
        console.log('Import qilingan joy qo\'shildi:', placeData);
    } catch (error) {
        console.error('Import qilingan joy qo\'shishda xatolik:', error);
    }
}

// Joylarni statistika ko'rsatish
function showPlacesStatistics() {
    // Filtrlangan statistika yangilash
    updateFilteredStats();

    // Statistika modalini ochish
    const statsModal = new bootstrap.Modal(document.getElementById('statsModal'));
    statsModal.show();
}
