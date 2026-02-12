// Halls sahifasi JavaScript fayli

// Random ranglar generatsiya qilish
const hallColors = [
    '#CC3F3F', // FF6B6B → dark coral
    '#2FA89C', // 4ECDC4 → teal
    '#2F8BA8', // 45B7D1 → steel blue
    '#6DAE94', // 96CEB4 → muted green
    '#D6C15A', // FFEAA7 → mustard
    '#B97DBB', // DDA0DD → plum
    '#6FB0A6', // 98D8C8 → dusty aqua
    '#D4B937', // F7DC6F → goldenrod
    '#9A6DB2', // BB8FCE → purple
    '#5DA0C5', // 85C1E9 → denim
    '#D49A3A', // F8C471 → burnt orange
    '#5FBF8A', // 82E0AA → forest green
    '#D36A5F', // F1948A → brick
    '#5DA0C5', // 85C1E9 → repeated denim
    '#B89ACF', // D7BDE2 → lavender
    '#7BBF9A', // A9DFBF → jade
    '#D4C35A', // F9E79F → ochre
    '#7DB2D1', // AED6F1 → muted blue
    '#A0A7A7', // D5DBDB → gray
    '#D4A8A2'  // FADBD8 → dusty rose
];


// Global rang xaritasi
window.hallColorMap = {};
let hallColorIndex = 0;

// Tartib bilan rang tanlash
function assignHallColor(hallId) {
    if (!window.hallColorMap[hallId]) {
        window.hallColorMap[hallId] = hallColors[hallColorIndex];
        hallColorIndex = (hallColorIndex + 1) % hallColors.length; // tugasa, boshidan
    }
    return window.hallColorMap[hallId];
}

function initHalls() {
    console.log('Halls sahifasi yuklandi');

    // Sahifa yuklanganda zallarni yuklash
    loadAllHalls();
    initPlaces()
    // Zallar ro'yxatini yuklash (select uchun)
    loadHallsForSelect();

    // Joy kartochkalari click
    document.querySelectorAll('.place-card').forEach(card => {
        card.addEventListener('click', function () {
            const placeName = this.querySelector('.card-title').textContent;
            const placeHall = this.querySelector('.text-muted').textContent;
            const placeCapacity = this.querySelector('.text-success').textContent;
            console.log('Joy tanlandi:', placeName, placeHall, placeCapacity);
        });
    });

    document.querySelectorAll(".hall-btn").forEach(btn => {
        btn.addEventListener("contextmenu", e => e.preventDefault());
        btn.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
    });

    // Document level da context menu ni o'chirish
    document.addEventListener('contextmenu', function (e) {
        if (e.target.classList.contains('hall-btn')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    // Touch events uchun context menu ni o'chirish
    document.addEventListener('touchstart', function (e) {

        if (e.target.classList.contains('hall-btn') && e.touches.length > 1) {
            console.log("Touch start  .... 22222 ")
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }, { passive: false });

    // Long press gesture ni o'chirish
    document.addEventListener('gesturestart', function (e) {
        if (e.target.classList.contains('hall-btn')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    document.addEventListener('gesturechange', function (e) {
        if (e.target.classList.contains('hall-btn')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    document.addEventListener('gestureend', function (e) {
        if (e.target.classList.contains('hall-btn')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    const confirmCheckbox = document.getElementById('confirmPlaceDeleteCheckbox');
    const confirmButton = document.getElementById('confirmPlaceDeleteBtn');
    const deleteConfirmModalEl = document.getElementById('placeDeleteConfirmModal');

    if (confirmCheckbox && confirmButton) {
        confirmCheckbox.addEventListener('change', function () {
            confirmButton.disabled = !this.checked;
        });
    }

    if (deleteConfirmModalEl && confirmCheckbox && confirmButton) {
        deleteConfirmModalEl.addEventListener('hidden.bs.modal', function () {
            confirmCheckbox.checked = false;
            confirmButton.disabled = true;
        });
    }

    const addPlaceModalEl = document.getElementById('addPlaceModal');
    if (addPlaceModalEl) {
        addPlaceModalEl.addEventListener('hidden.bs.modal', function () {
            resetAddPlaceHallSelection();
        });
    }

    // Hall delete confirm modal uchun
    const hallConfirmCheckbox = document.getElementById('confirmHallDeleteCheckbox');
    const hallConfirmButton = document.getElementById('confirmHallDeleteBtn');
    const hallDeleteConfirmModalEl = document.getElementById('hallDeleteConfirmModal');

    if (hallConfirmCheckbox && hallConfirmButton) {
        hallConfirmCheckbox.addEventListener('change', function () {
            hallConfirmButton.disabled = !this.checked;
        });
    }

    if (hallDeleteConfirmModalEl && hallConfirmCheckbox && hallConfirmButton) {
        hallDeleteConfirmModalEl.addEventListener('hidden.bs.modal', function () {
            hallConfirmCheckbox.checked = false;
            hallConfirmButton.disabled = true;
        });
    }

    const freeButton = document.getElementById('freePaymentBtn');
    const paidButton = document.getElementById('paidPaymentBtn');
    const hiddenDiv = document.querySelector('.hidden-div');

    // Agar tugmalar topilsa
    if (freeButton && paidButton && hiddenDiv) {
        // Bepul tugma bosilganda
        freeButton.addEventListener('click', function () {
            alert("Freee button ")
            // Barcha tugmalardan active class ni olib tashlash
            freeButton.classList.remove('active');
            paidButton.classList.remove('active');

            // Bepul tugmasini active qilish
            freeButton.classList.add('active');

            // Hidden div ni yashirish
            hiddenDiv.style.display = 'none';

            // Input maydonlarini tozalash
            document.getElementById('placePrice').value = '';
            document.getElementById('placePriceType').value = 'percentage';

            console.log('Bepul to\'lov turi tanlandi');
        });

        // To'lovli tugma bosilganda
        paidButton.addEventListener('click', function () {
            // Barcha tugmalardan active class ni olib tashlash
            freeButton.classList.remove('active');
            paidButton.classList.remove('active');

            // To'lovli tugmasini active qilish
            paidButton.classList.add('active');

            // Hidden div ni ko'rsatish
            hiddenDiv.style.display = 'flex';

            console.log('To\'lovli to\'lov turi tanlandi');
        });

        // Sahifa yuklanganda hidden div ni yashirish
        hiddenDiv.style.display = 'none';
    }


    const numpadInputs = document.querySelectorAll('.numpad-input');

    numpadInputs.forEach(input => {
        const numpadId = input.getAttribute('data-numpad-id');
        const numpad = document.getElementById(numpadId);

        if (numpad) {
            // Focus bo'lganda numpad ochilish
            input.addEventListener('focus', function () {
                // Barcha numpadlarni yopish
                document.querySelectorAll('.num-pad-modal').forEach(np => {
                    np.style.display = 'none';
                });
                // Faqat hozirgi numpadni ochish
                numpad.style.display = 'block';
            });

            // Blur bo'lganda numpad yopilish
            input.addEventListener('blur', function () {
                // Kichik delay berish (agar numpad tugmasiga bosilgan bo'lsa)
                setTimeout(() => {
                    // Agar numpad ichida focus bo'lmasa, yopish
                    if (!numpad.contains(document.activeElement)) {
                        numpad.style.display = 'none';
                    }
                }, 200);
            });

            // Numpad tugmalariga bosilganda input'ga focus qaytarish
            numpad.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('mousedown', function (e) {
                    e.preventDefault();
                    setTimeout(() => {
                        input.focus();
                    }, 50);
                });
            });
        }
    });

};

// Long press event listener qo'shish
function addLongPressListener(element, callback, duration = 600) {
    let pressTimer = null;
    let isLongPress = false;
    let progressElement = null;

    const startPress = (e) => {
        isLongPress = false;
        // Visual feedback - button rangini o'zgartirish
        element.style.transform = 'scale(0.95)';
        element.style.opacity = '0.8';

        // Progress indicator yaratish
        progressElement = document.createElement('div');
        progressElement.className = 'long-press-progress';
        progressElement.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #007bff 0%, #0056b3 100%);
            width: 0%;
            transition: width ${duration}ms linear;
            border-radius: 0 0 4px 4px;
            z-index: 1001;
        `;
        element.style.position = 'relative';
        element.appendChild(progressElement);

        // Progress animation
        setTimeout(() => {
            if (progressElement) {
                progressElement.style.width = '100%';
            }
        }, 10);

        pressTimer = setTimeout(() => {
            isLongPress = true;
            // Long press bo'lganda visual feedback
            element.classList.add('long-press-animation');
            element.style.transform = 'scale(1.05)';
            element.style.boxShadow = '0 0 20px rgba(0,123,255,0.5)';
            callback(e);

            // Animation ni tozalash
            setTimeout(() => {
                element.classList.remove('long-press-animation');
            }, 600);
        }, duration);
    };

    const endPress = (e) => {
        clearTimeout(pressTimer);
        // Visual feedback ni qaytarish
        element.style.transform = '';
        element.style.opacity = '';
        element.style.boxShadow = '';

        // Progress indicator ni olib tashlash
        if (progressElement) {
            progressElement.remove();
            progressElement = null;
        }

        if (isLongPress) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    };

    const cancelPress = () => {
        clearTimeout(pressTimer);
        isLongPress = false;
        // Visual feedback ni qaytarish
        element.style.transform = '';
        element.style.opacity = '';
        element.style.boxShadow = '';

        // Progress indicator ni olib tashlash
        if (progressElement) {
            progressElement.remove();
            progressElement = null;
        }
    };

    // Touch events
    element.addEventListener('touchstart', startPress, { passive: false });
    element.addEventListener('touchend', endPress, { passive: false });
    element.addEventListener('touchcancel', cancelPress, { passive: false });

    // Mouse events
    element.addEventListener('mousedown', startPress, { passive: false });
    element.addEventListener('mouseup', endPress, { passive: false });
    element.addEventListener('mouseleave', cancelPress, { passive: false });

    // Context menu ni to'liq o'chirish
    element.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });

    // Touch context menu ni ham o'chirish
    element.addEventListener('touchstart', (e) => {
        if (e.touches.length > 1) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }, { passive: false });

    // Long press context menu ni o'chirish
    element.addEventListener('gesturestart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });

    element.addEventListener('gesturechange', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });

    element.addEventListener('gestureend', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });

    // Select ni o'chirish
    element.addEventListener('selectstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });

    element.addEventListener('dragstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    });
}

// Zal tahrirlash modalini ochish
function openHallModal(hallName, placesCount, hallId) {
    console.log('Zal modal ochildi:', hallName, placesCount, hallId);

    document.getElementById('editHallId').value = hallId;
    document.getElementById('editHallName').value = hallName;
    // document.getElementById('editHallPlaces').value = placesCount;
    // document.getElementById('editHallDescription').value = hallDescription;

    // Icon ni belgilash
    // const iconSelect = document.getElementById('editHallIcon');
    const iconMap = {
        'Asosiy zal': 'building',
        'VIP zal': 'glass-cheers',
        'Terrasa': 'umbrella-beach',
        'Premium zal': 'crown',
        'Katta zal': 'users',
        'Koridor': 'door-open'
    };



    const modal = new bootstrap.Modal(document.getElementById('editHallModal'));
    modal.show();
}

// Zal o'zgarishlarini saqlash
async function saveHallChanges() {
    const hallId = document.getElementById('editHallId').value;
    const hallName = document.getElementById('editHallName').value;
    // const hallDescription = document.getElementById('editHallDescription').value;
    const hallPlaces = 0 //document.getElementById('editHallPlaces').value;
    // const hallIcon = document.getElementById('editHallIcon').value;
    const hallIcon = null;
    if (!hallName) {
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
        // API orqali zalni yangilash
        const hallData = {
            name: hallName,
            places_count: parseInt(hallPlaces),
            icon: hallIcon,
            // description: hallDescription
        };

        const response = await window.go.handlers.HallsApp.UpdateHall(parseInt(hallId), hallData);

        console.log('Zal saqlandi:', response);
        Toastify({
            text: `"${hallName}" zal muvaffaqiyatli saqlandi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const modal = bootstrap.Modal.getInstance(document.getElementById('editHallModal'));
        modal.hide();

        // Zallar ro'yxatini yangilash
        await refreshHallsList();

    } catch (error) {
        console.error('Zal saqlashda xatolik:', error);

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

// Zalni o'chirish
async function deleteHall() {
    const hallId = document.getElementById('editHallId').value;
    const hallName = document.getElementById('editHallName').value;

    try {
        // API orqali zalni o'chirish
        await window.go.handlers.HallsApp.DeleteHall(parseInt(hallId));

        console.log('Zal o\'chirildi:', hallId, hallName);
        Toastify({
            text: `"${hallName}" zal muvaffaqiyatli o'chirildi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const modal = bootstrap.Modal.getInstance(document.getElementById('editHallModal'));
        modal.hide();

        const confrimModal = bootstrap.Modal.getInstance(document.getElementById('hallDeleteConfirmModal'));
        confrimModal.hide();

        // Zallar ro'yxatini yangilash
        await refreshHallsList();

    } catch (error) {
        console.error('Zal o\'chirishda xatolik:', error);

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

// Joy tahrirlash modalini ochish
function openPlaceEditModal(id, name, hall, capacity) {
    console.log('Joy modal ochildi:', id, name, hall, capacity);

    document.getElementById('editPlaceId').value = id;
    document.getElementById('editPlaceName').value = name;
    document.getElementById('editPlaceHall').value = hall;
    document.getElementById('editPlaceCapacity').value = capacity;

    const modal = new bootstrap.Modal(document.getElementById('placeEditModal'));
    modal.show();
}

function openPlaceDeleteConfirm() {
    const placeId = document.getElementById('editPlaceId').value;
    const placeName = document.getElementById('editPlaceName').value;
    const confirmModalEl = document.getElementById('placeDeleteConfirmModal');
    const confirmNameEl = document.getElementById('confirmPlaceDeleteName');
    const confirmIdInput = document.getElementById('confirmDeletePlaceId');
    const confirmCheckbox = document.getElementById('confirmPlaceDeleteCheckbox');
    const confirmButton = document.getElementById('confirmPlaceDeleteBtn');

    if (!placeId || !confirmModalEl || !confirmButton) {
        Toastify({
            text: 'Joyni o\'chirish uchun kerakli ma\'lumotlar topilmadi.',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    if (confirmNameEl) {
        confirmNameEl.textContent = `"${placeName}"`;
    }

    if (confirmIdInput) {
        confirmIdInput.value = placeId;
    }

    if (confirmCheckbox) {
        confirmCheckbox.checked = false;
    }

    confirmButton.disabled = true;
    confirmButton.dataset.placeId = placeId;
    confirmButton.dataset.placeName = placeName;

    const confirmModal = bootstrap.Modal.getOrCreateInstance(confirmModalEl);
    confirmModal.show();
}

function openHallDeleteConfirm() {
    const hallId = document.getElementById('editHallId').value;
    const hallName = document.getElementById('editHallName').value;
    const hallPlaces = document.getElementById('editHallPlaces') ? document.getElementById('editHallPlaces').value : null;

    const confirmModalEl = document.getElementById('hallDeleteConfirmModal');
    const confirmNameEl = document.getElementById('confirmHallDeleteName');
    const confirmIdInput = document.getElementById('confirmDeleteHallId');
    const confirmCheckbox = document.getElementById('confirmHallDeleteCheckbox');
    const confirmButton = document.getElementById('confirmHallDeleteBtn');

    if (!hallId || !confirmModalEl || !confirmButton) {
        Toastify({
            text: 'Zalni o\'chirish uchun kerakli ma\'lumotlar topilmadi.',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    if (hallPlaces && parseInt(hallPlaces) > 0) {
        // Mavjud tekshiruvdan ham foydalansak bo'ladi, lekin bu yerda ham ogohlantiramiz
        Toastify({
            text: `"${hallName}" zalida joylar mavjud, iltimos, avval joylarni o'chiring!`,
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    if (confirmNameEl) {
        confirmNameEl.textContent = `"${hallName}"`;
    }

    if (confirmIdInput) {
        confirmIdInput.value = hallId;
    }

    if (confirmCheckbox) {
        confirmCheckbox.checked = false;
    }

    confirmButton.disabled = true;

    const confirmModal = bootstrap.Modal.getOrCreateInstance(confirmModalEl);
    confirmModal.show();
}

function resetAddPlaceHallSelection() {
    const placeHallInput = document.getElementById('placeHall');
    const placeHallContainer = document.getElementById('placeHallButtonContainer');

    if (placeHallInput) {
        placeHallInput.value = '';
    }

    if (placeHallContainer) {
        placeHallContainer.querySelectorAll('.hall-select-btn').forEach(btn => {
            btn.classList.remove('btn-primary', 'text-white', 'active');
            btn.classList.add('btn-outline-primary');
        });
    }
}

// Joy o'zgarishlarini saqlash
function savePlaceChanges() {
    const placeId = document.getElementById('editPlaceId').value;
    const placeName = document.getElementById('editPlaceName').value;
    const placeHall = document.getElementById('editPlaceHall').value;
    const placeCapacity = document.getElementById('editPlaceCapacity').value;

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

    console.log('Joy saqlandi:', { id: placeId, name: placeName, hall: placeHall, capacity: placeCapacity });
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
}


// Barcha zallarni olish va HTML ga joylashtirish
async function loadAllHalls() {
    try {
        const response = await window.go.handlers.HallsApp.GetHalls();
        console.log('Zallar yuklandi:', response);

        // Zallarni HTML ga joylashtirish
        renderHalls(response);

        return response;
    } catch (error) {
        console.error('Zallarni yuklashda xatolik:', error);

        // Xatolik bo'lsa, standart zallarni ko'rsatish
        const defaultHalls = [];

        renderHalls(defaultHalls);
        return defaultHalls;
    }
}

// Zallarni HTML ga joylashtirish
function renderHalls(halls) {
    const hallsContainer = document.getElementById('hallsContainer');

    if (!hallsContainer) {
        console.error('Zallar container topilmadi');
        return;
    }

    // Container ni tozalash
    hallsContainer.innerHTML = '';
    const all_button = document.createElement('button');
    all_button.className = `btn btn-primary`;
    all_button.innerHTML = `<i class="fa fa-list"></i> Barcha joylar`;
    all_button.onclick = () => filterPlacesByHall("all");
    all_button.style.marginLeft = `10px !important`;
    all_button.style.marginRight = `10px !important`;
    hallsContainer.appendChild(all_button);

    // Har bir zal uchun button yaratish
    halls.forEach(hall => {
        const hallButton = createHallButton(hall);
        hallsContainer.appendChild(hallButton);
    });

    console.log(`${halls.length} ta zal HTML ga joylashtirildi`);
}

// Zal button yaratish
function createHallButton(hall) {
    const div = document.createElement('div');
    const button = document.createElement('button');

    // Zal uchun random rang belgilash
    const hallColor = assignHallColor(hall.id);

    // Icon va rangni belgilash
    const iconClass = getIconClass(hall.icon);
    button.className = `btn btn-outline-primary hall-btn`;

    // Random rangli border qo'shish
    button.style.borderColor = hallColor;
    button.style.borderWidth = '1px';
    button.style.borderStyle = 'solid';
    button.style.color = hallColor;
    button.style.backgroundColor = 'transparent';
    button.style.transition = 'all 0.3s ease';

    // Hover effektlari
    button.addEventListener('mouseenter', function () {
        this.style.backgroundColor = hallColor;
        this.style.color = 'white';
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = `0 4px 15px ${hallColor}40`;
    });

    button.addEventListener('mouseleave', function () {
        this.style.backgroundColor = 'transparent';
        this.style.color = hallColor;
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });

    // Oddiy click uchun
    button.onclick = () => filterPlacesByHall(hall.id);

    // Long press uchun event listener qo'shish
    addLongPressListener(button, (e) => {
        console.log('Long press detected for hall:', hall.name);

        openHallModal(hall.name, hall.places_count, hall.id);
    }, 600);

    button.innerHTML = `
        <i class="fas fa-${iconClass} me-2"></i>
        ${hall.name}
        <span class="badge ms-2" style="background-color: ${hallColor}; color: white;">${hall.places_count}</span>
    `;

    div.className = `d-flex justify-content-between align-items-center mr-4`;
    div.appendChild(button);

    // Edit button (hozircha yashirin, long press orqali ochiladi)
    const editButton = document.createElement('button');
    editButton.className = `btn btn-primary ml-2 edit-hall-btn`;
    editButton.style.marginLeft = `10px !important`;
    editButton.style.display = 'none'; // Yashirin
    editButton.innerHTML = `<i class="fa fa-edit"></i>`;
    editButton.onclick = () => openHallModal(hall.name, hall.places_count, hall.id);
    div.appendChild(editButton);

    return div;
}

// Icon class ni belgilash
function getIconClass(icon) {
    const iconMap = {
        'building': 'building',
        'glass-cheers': 'glass-cheers',
        'umbrella-beach': 'umbrella-beach',
        'crown': 'crown',
        'users': 'users',
        'door-open': 'door-open'
    };
    return iconMap[icon] || 'building';
}

// Button rangini belgilash
function getButtonClass(icon) {
    const classMap = {
        'building': 'btn-outline-primary',
        'glass-cheers': 'btn-outline-warning',
        'umbrella-beach': 'btn-outline-success',
        'crown': 'btn-outline-danger',
        'users': 'btn-outline-info',
        'door-open': 'btn-outline-secondary'
    };
    return classMap[icon] || 'btn-outline-primary';
}

// Badge rangini belgilash
function getBadgeClass(icon) {
    const classMap = {
        'building': 'primary',
        'glass-cheers': 'warning',
        'umbrella-beach': 'success',
        'crown': 'danger',
        'users': 'info',
        'door-open': 'secondary'
    };
    return classMap[icon] || 'primary';
}



// Zallar ro'yxatini yangilash
function refreshHallsList() {
    loadAllHalls();
    loadHallsForSelect(); // Select ni ham yangilash
}

// Zallar ro'yxatini select elementiga yuklash
async function loadHallsForSelect() {
    try {
        const halls = await window.go.handlers.HallsApp.GetHalls();

        const placeHallInput = document.getElementById('placeHall');
        const placeHallContainer = document.getElementById('placeHallButtonContainer');

        if (placeHallContainer && placeHallInput) {
            placeHallContainer.innerHTML = '';
            placeHallInput.value = '';

            if (halls.length === 0) {
                const emptyState = document.createElement('div');
                emptyState.className = 'text-muted small';
                emptyState.textContent = 'Zallar topilmadi.';
                placeHallContainer.appendChild(emptyState);
            } else {
                halls.forEach(hall => {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'btn btn-outline-primary btn-sm hall-select-btn';
                    button.textContent = hall.name;
                    button.dataset.hallId = hall.id;

                    button.addEventListener('click', function () {
                        placeHallContainer.querySelectorAll('.hall-select-btn').forEach(btn => {
                            btn.classList.remove('btn-primary', 'text-white', 'active');
                            btn.classList.add('btn-outline-primary');
                        });

                        this.classList.remove('btn-outline-primary');
                        this.classList.add('btn-primary', 'text-white', 'active');

                        placeHallInput.value = hall.id;
                    });

                    placeHallContainer.appendChild(button);
                });
            }
        } else {
            console.warn('Yangi joy modalidagi zal tanlash elementi topilmadi');
        }

        // editPlaceHall select elementini ham to'ldirish
        const editPlaceHallSelect = document.getElementById('editPlaceHall');
        if (editPlaceHallSelect) {
            editPlaceHallSelect.innerHTML = '<option value="">Zalni tanlang</option>';
            halls.forEach(hall => {
                const option = document.createElement('option');
                option.value = hall.id;
                option.textContent = hall.name;
                editPlaceHallSelect.appendChild(option);
            });
        }

        console.log(`${halls.length} ta zal select ga yuklandi`);

    } catch (error) {
        console.error('Zallarni yuklashda xatolik:', error);
        // Xatolik yuz berganda standart zallarni ko'rsatish
        const placeHallContainer = document.getElementById('placeHallButtonContainer');
        const placeHallInput = document.getElementById('placeHall');
        const editPlaceHallSelect = document.getElementById('editPlaceHall');

        if (placeHallContainer) {
            placeHallContainer.innerHTML = '';
            const errorState = document.createElement('div');
            errorState.className = 'text-muted small';
            errorState.textContent = 'Zallarni yuklashda xatolik.';
            placeHallContainer.appendChild(errorState);
        }

        if (placeHallInput) {
            placeHallInput.value = '';
        }

        if (editPlaceHallSelect) {
            editPlaceHallSelect.innerHTML = `
                 <option value="" disabled>Zallar topilmadi</option>
                
            `;
        }
    }
}

// Yangi zal qo'shish
async function addNewHall() {
    const hallName = document.getElementById('hallName').value.trim();
    const hallIcon = null;
    const hallDescription = '' //document.getElementById('hallDescription').value.trim();
    const hallPlacesCount = 0; // parseInt(document.getElementById('hallPlacesCount').value) || 0;


    if (!hallName) {
        Toastify({
            text: 'Iltimos, zal nomini kiriting!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();

        return;
    }

    try {
        const hallData = {
            name: hallName,
            icon: hallIcon,
            description: hallDescription || null,
            places_count: hallPlacesCount

        };

        const response = await window.go.handlers.HallsApp.CreateHall(hallData);

        console.log('Yangi zal qo\'shildi:', response);

        Toastify({
            text: 'Zal muvaffaqiyatli qo\'shildi!',
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        // Modalni yopish
        const modal = bootstrap.Modal.getInstance(document.getElementById('addHallModal'));
        modal.hide();

        // Formani tozalash
        document.getElementById('addHallForm').reset();

        // Zallar ro'yxatini yangilash (sahifani reload qilmasdan)
        await refreshHallsList();

    } catch (error) {
        console.error('Zal qo\'shishda xatolik:', error);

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





// To'lov turi tugmalari uchun JavaScript

// To'lov turi tugmalarini ID orqali topish


// To'lov ma'lumotlarini olish funksiyasi
function getPaymentData() {
    const freeButton = document.getElementById('freePaymentBtn');
    const paidButton = document.getElementById('paidPaymentBtn');

    if (freeButton && freeButton.classList.contains('active')) {
        // Bepul tanlangan
        return {
            type: 'free',
            price: 0,
            priceType: null
        };
    } else if (paidButton && paidButton.classList.contains('active')) {
        // To'lovli tanlangan
        const price = document.getElementById('placePrice').value;
        const priceType = document.getElementById('placePriceType').value;

        return {
            type: 'paid',
            price: parseFloat(price) || 0,
            priceType: priceType
        };
    }

    return null;
}

// To'lov ma'lumotlarini tekshirish funksiyasi
function validatePaymentData() {
    const paymentData = getPaymentData();

    if (!paymentData) {
        return false;
    }

    if (paymentData.type === 'paid') {
        const price = document.getElementById('placePrice').value;
        if (!price || parseFloat(price) <= 0) {
            Toastify({
                text: 'Iltimos, to\'lov miqdorini kiriting!',
                duration: 3000,
                gravity: 'top',
                className: "danger",
                position: 'center',
                close: true,
            }).showToast();
            return false;
        }
    }

    return true;
}

// Umumiy Numpad funksiyalari

// Barcha numpad-input class'li input'larni topish



// Umumiy addToNumpad funksiyasi
function addToNumpad(inputId, digit) {
    const input = document.getElementById(inputId);
    if (!input) return;

    let currentValue = input.value || "";
    let maxValue = 100; // Default (capacity)

    // Price fieldmi?
    const isPriceField = (inputId === 'placePrice' || inputId === 'editPlacePrice');

    if (isPriceField) {
        // Narx uchun 7 ta belgigacha ruxsat beramiz
        if (currentValue.length >= 7) return;
        const newValue = (currentValue === '0') ? digit : (currentValue + digit);
        if (/^\d{1,7}$/.test(newValue)) {
            input.value = newValue;
        }
        return;
    }

    // Max qiymatni input atributidan olish (capacitylar uchun)
    if (inputId === 'placeCapacity') {
        maxValue = 150;
    } else if (inputId === 'editPlaceCapacity') {
        maxValue = 150;
    }

    // Yangi qiymatni hosil qilish (capacitylar uchun)
    if (currentValue.length >= 2) {
        currentValue = '';
    }

    const newValue = currentValue + digit;

    // Faqat raqamlar va max gacha
    const numValue = parseInt(newValue);
    if (!isNaN(numValue) && numValue >= 1 && numValue <= maxValue) {
        input.value = newValue;
    } else if (newValue === '' || newValue === '0') {
        input.value = '';
    }
}

function deleteLastDigitNumpad(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const currentValue = input.value || "";
    if (currentValue.length > 1) {
        input.value = currentValue.slice(0, -1);
    } else {
        input.value = '';
    }
}

function clearNumpad(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.value = '';
}