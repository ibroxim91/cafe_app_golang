// Kategoriya buttonlari uchun context menu ni o'chirish


document.addEventListener("DOMContentLoaded", function () {

    // Kategoriya buttonlari uchun context menu ni o'chirish
    document.querySelectorAll('.d-flex.flex-wrap .btn').forEach(btn => {
        btn.addEventListener('contextmenu', e => e.preventDefault());
        btn.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    });

    // Document level da context menu ni o'chirish
    document.addEventListener('contextmenu', function (e) {
        if (e.target.classList.contains('btn') && e.target.closest('.d-flex.flex-wrap')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    // Touch events uchun context menu ni o'chirish
    document.addEventListener('touchstart', function (e) {
        if (e.target.classList.contains('btn') && e.target.closest('.d-flex.flex-wrap') && e.touches.length > 1) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }, { passive: false });

    // Long press gesture ni o'chirish
    document.addEventListener('gesturestart', function (e) {
        if (e.target.classList.contains('btn') && e.target.closest('.d-flex.flex-wrap')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    document.addEventListener('gesturechange', function (e) {
        if (e.target.classList.contains('btn') && e.target.closest('.d-flex.flex-wrap')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    document.addEventListener('gestureend', function (e) {
        if (e.target.classList.contains('btn') && e.target.closest('.d-flex.flex-wrap')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });
});


async function initFoodsPage() {

    // await loadCategories();
    // Sahifa yuklanganda taomlarni yuklash
    await loadAllFoods();
    // Kategoriya select uchun ro'yxatni yuklab qo'yish
    await loadCategoriesForFoodSelect();
    initFoodPriceNumpad();
    initFoodDeleteConfirm();
    initCategories()
};

async function loadFoods() {
    try {
        const response = window.go.main.App.GetFoods();
        console.log('Taomlar yuklandi:', response);

        // Taomlarni     HTML ga joylashtirish

        return response;
    } catch (error) {
        console.error('Taomlarni yuklashda xatolik:', error);
    }
}

async function loadCategories() {
    try {
        const response = window.go.main.App.GetCategories();
        console.log('Kategoriyalar yuklandi:', response);

        // Kategoriyalarni HTML ga joylashtirish
    } catch (error) {
        console.error('Kategoriyalarni yuklashda xatolik:', error);
    }
}





// Numpad funksiyalari (Price uchun)
document.addEventListener('DOMContentLoaded', function () {
    // Barcha numpad-input class'li input'larni topish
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
});

// Price uchun numpad funksiyalari
function addToNumpadPrice(inputId, digit) {
    const input = document.getElementById(inputId);
    if (!input) return;
    console.log('addToNumpadPrice', inputId, digit);
    let currentValue = input.value || "";

    // Yangi qiymatni hosil qilish
    const newValue = currentValue + digit;

    // Faqat raqamlar
    // 2xonali son yozish imkoni 
    if (newValue.length <= 2 || newValue === '') {
        input.value = newValue;
    }
}

function deleteLastDigitNumpadPrice(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const currentValue = input.value || "";
    if (currentValue.length > 1) {
        input.value = currentValue.slice(0, -1);
    } else {
        input.value = '';
    }
}

function clearNumpadPrice(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.value = '';
}


// Taomlar sahifasi JavaScript fayli

let allFoods = [];
let activePriceInput = null;
let hideNumpadTimer = null;
// Barcha taomlarni olish va HTML ga joylashtirish
async function loadAllFoods() {
    try {
        const response = await window.go.main.App.GetFoods();
        console.log('Taomlar yuklandi:', response);

        // Taomlarni HTML ga joylashtirish
        allFoods = response;
        renderFoods(response);

        return response;
    } catch (error) {
        console.error('Taomlarni yuklashda xatolik:', error);

        // Xatolik bo'lsa, standart taomlarni ko'rsatish
        const defaultFoods = [];

        renderFoods(defaultFoods);

        return defaultFoods;
    }
}

// Taomlarni HTML ga joylashtirish
function renderFoods(foodsList) {
    const foodsContainer = document.querySelector('#foodsContainer');

    if (!foodsContainer) {
        console.error('Taomlar container topilmadi');
        return;
    }

    // Container ni tozalash
    foodsContainer.innerHTML = '';

    // Har bir taom uchun card yaratish
    if (foodsList.length === 0) {
        console.error('Taomlar topilmadi');
        return;
    }
    foodsList.forEach(food => {
        const foodCard = createFoodCard(food);
        foodsContainer.appendChild(foodCard);
    });

    console.log(`${foodsList.length} ta taom HTML ga joylashtirildi`);
}

// Taom card yaratish
function createFoodCard(food) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'col-md-6 col-lg-3';
    // cardDiv.style.backgroundImage = "url(/static/images/devzira_osh.png)"
    // Status badge rangi
    const statusBadgeClass = getStatusBadgeClass(food.status);
    const statusCardClass = getStatusCardClass(food.status);
    const statusText = getStatusText(food.status);
    let food_image = '/assets/images/food_placeholder.png'
    if (food.image) {
        food_image = food.image
    }
    cardDiv.innerHTML = `
        <div class="card h-100 food-card position-relative border ${statusCardClass}"
         id="foodCard${food.id}" data-id="${food.id}" 
        data-name="${food.name}" 
         data-price="${food.price}" data-status="${food.status}"
        onclick="openStatusModal(${food.id})">
        <div class="food-status">
                    <span class="badge ${statusBadgeClass}">${statusText}</span>
                </div>
            <div class="food-image"  style="background-image: url();">
                <img src="${food_image}">
            </div>
            <div class="card-body text-center">
                
                <h3 class="card-title mb-1">${food.name}</h3>
                <h4 class="text-success fw-bold mb-0 ">${formatPrice(food.price)} so'm</h4>
            </div>
        </div>
    `;

    return cardDiv;
}

// Status badge rangi
function getStatusBadgeClass(status) {
    const statusMap = {
        'active': 'bg-success',
        'today_not': 'bg-danger',
        'over': 'bg-warning',
        'not_active': 'bg-secondary'
    };

    return statusMap[status] || 'bg-secondary';
}


function getStatusCardClass(status) {
    const statusMap = {
        // 'active': 'bg-success-card',
        'today_not': 'bg-danger-card',
        'over': 'bg-warning-card',
        'not_active': 'bg-secondary-card'
    };

    return statusMap[status] || 'bg-light';
}


// Status text
function getStatusText(status) {
    const statusMap = {
        'active': 'Mavjud',
        'today_not': 'Tugadi',
        'over': "Bugun yo'q",
        'not_active': 'Mavjud emas'
    };

    return statusMap[status] || 'Noma\'lum';
}

// Narxni formatlash
function formatPrice(price) {
    if (price === undefined || price === null) {
        return "0";
    }
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}


// Global o‘zgaruvchi



// Kategoriya bo'yicha taomlarni filtrlash
function filterFoodsByCategory(categoryId, categoryName) {
    console.log('Taomlar filtrlanyapti:', categoryId, categoryName);

    let filteredFoods;

    if (categoryId === 0) {
        // Barchasi
        filteredFoods = allFoods;
    } else {
        // Faqat tanlangan kategoriya
        filteredFoods = allFoods.filter(food => food.category_id === categoryId);
    }

    renderFoods(filteredFoods);
}

// Yangi taom qo'shish modalini ochish
function openAddFoodModal() {
    console.log('Yangi taom modal ochildi');

    // Formani tozalash
    document.getElementById('addFoodForm').reset();
    // Kategoriyalarni yangilab olish (zarurat bo'lsa)
    loadCategoriesForFoodSelect();

    // Modalni ochish
    const modal = new bootstrap.Modal(document.getElementById('addFoodModal'));
    modal.show();
}

// Kategoriyalarni serverdan olib, yangi taom modalidagi select ga joylash
async function loadCategoriesForFoodSelect() {
    try {
        const response = await window.go.main.App.GetCategories();
        console.log("Kategoriyalar yuklandi:", response);
        const categories = response || [];
        const selectEl = document.getElementById('newFoodCategory');
        const hiddenInput = document.getElementById('newFoodCategoryValue');
        // alert("Kategoriyalar yuklandi");
        console.log("selectEl ", selectEl)
        if (!selectEl) return;
        // Tozalash va placeholder qo'yish
        selectEl.innerHTML = '';

        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-outline-primary category-name';
            btn.textContent = cat.name;
            btn.setAttribute('data-category-id', cat.id);
            btn.setAttribute('type', 'button');
            btn.id = `category-name-${cat.id}`;

            // Click hodisasi
            btn.addEventListener('click', () => {
                // Barcha buttonlardan "active" klassini olib tashlash
                document.querySelectorAll('.category-name').forEach(b => {
                    b.classList.remove('active');
                });

                // Faol buttonga "active" klassini qo‘shish
                btn.classList.add('active');

                // Tanlangan ID ni hidden inputga yozish
                hiddenInput.value = cat.id;
            });

            selectEl.appendChild(btn);
        });
    } catch (e) {
        console.error('Kategoriyalarni yuklashda xatolik (food select):', e);
    }
}

// Yangi taom qo'shish
async function addNewFood() {
    const foodName = document.getElementById('newFoodName').value;
    const foodPrice = document.getElementById('newFoodPrice').value;
    let newFoodPriceKg = document.getElementById('newFoodPriceKg').value || 0
    const foodCategory = document.getElementById('newFoodCategoryValue').value;
    const newFoodImage = document.getElementById('newFoodImage').files[0];
    const foodDescription = document.getElementById('newFoodDescription').value;

    if (!foodName || !foodPrice || !foodCategory) {
        Toastify({
            text: 'Iltimos, barcha majburiy maydonlarni to\'ldiring!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }
    let imageBase64 = null;
    if (newFoodImage) {
        imageBase64 = await fileToBase64(newFoodImage);
    }
    if (newFoodPriceKg) {
        newFoodPriceKg = parseInt(newFoodPriceKg)
    }

    try {
        const foodData = {
            name: foodName,
            price: parseInt(foodPrice),
            category_id: parseInt(foodCategory),
            description: foodDescription || null,
            status: 'active',
            image: imageBase64,
            price_kg: newFoodPriceKg
        };
        console.log("Yangi taom qo'shilmoqda:", foodData);

        const response = await window.go.handlers.App.CreateFood(foodData);

        console.log("Yangi taom qo'shildi:", response);
        Toastify({
            text: `"${foodName}" taomi muvaffaqiyatli qo'shildi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        // Modalni yopish
        const modal = bootstrap.Modal.getInstance(document.getElementById('addFoodModal'));
        modal.hide();

        // Taomlar ro'yxatini yangilash
        await loadAllFoods();

    } catch (error) {
        console.error('Taom qo\'shishda xatolik:', error);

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


function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
    });
}

// Taomni tahrirlash modalini ochish
function openEditFoodModal(foodId, foodName, foodPrice, foodCategory, foodDescription,
    foodStatus, foodPriceKg, foodImage) {
    console.log('Taom tahrirlash modal ochildi:', foodId, foodName);

    // Modal maydonlarini to'ldirish
    document.getElementById('editFoodId').value = foodId;
    document.getElementById('editFoodName').value = foodName;
    document.getElementById('editFoodPrice').value = foodPrice;
    document.getElementById('editFoodDescription').value = foodDescription || '';
    document.getElementById('editFoodPriceKg').value = foodPriceKg || '';
    document.getElementById('editFoodPriceKg').value = foodPriceKg || '';
    document.getElementById('currentImage').src = foodImage || '';
    // document.getElementById('editFoodStatus').value = foodStatus;

    // Kategoriya qiymatini saqlash
    const editCategoryHiddenInput = document.getElementById('editFoodCategoryValue');
    if (editCategoryHiddenInput) {
        editCategoryHiddenInput.value = foodCategory || '';
    }

    // Kategoriyalarni yuklash va tanlash
    loadCategoriesForEditSelect(foodCategory);

    // Modalni ochish
    const modal = new bootstrap.Modal(document.getElementById('editFoodModal'));
    modal.show();
}

// Edit modal uchun kategoriyalarni yuklash
async function loadCategoriesForEditSelect(selectedCategoryId = null) {
    try {
        const response = await window.go.main.App.GetCategories();
        const categories = response || [];
        const container = document.getElementById('editFoodCategory');
        const hiddenInput = document.getElementById('editFoodCategoryValue');

        if (!container || !hiddenInput) return;

        container.innerHTML = '';
        hiddenInput.value = selectedCategoryId || '';

        if (!categories.length) {
            const emptyState = document.createElement('div');
            emptyState.className = 'text-muted small';
            emptyState.textContent = 'Kategoriyalar topilmadi.';
            container.appendChild(emptyState);
            return;
        }

        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn btn-outline-primary btn-sm edit-category-btn';
            btn.textContent = cat.name;
            btn.dataset.categoryId = cat.id;

            btn.addEventListener('click', () => {
                container.querySelectorAll('.edit-category-btn').forEach(button => {
                    button.classList.remove('active', 'btn-primary', 'text-white');
                    button.classList.add('btn-outline-primary');
                });

                btn.classList.remove('btn-outline-primary');
                btn.classList.add('btn-primary', 'text-white', 'active');

                hiddenInput.value = cat.id;
            });

            if (selectedCategoryId && cat.id === selectedCategoryId) {
                btn.classList.remove('btn-outline-primary');
                btn.classList.add('btn-primary', 'text-white', 'active');
            }

            container.appendChild(btn);
        });
    } catch (e) {
        console.error('Kategoriyalarni yuklashda xatolik (edit select):', e);
    }
}

// Taom o'zgarishlarini saqlash
async function saveFoodChanges() {
    const foodId = document.getElementById('editFoodId').value;
    const foodName = document.getElementById('editFoodName').value;
    const foodPrice = document.getElementById('editFoodPrice').value;
    const foodCategory = document.getElementById('editFoodCategoryValue').value;
    const foodDescription = document.getElementById('editFoodDescription').value;
    let foodPriceKg = document.getElementById('editFoodPriceKg').value || 0
    const foodImage = document.getElementById('editFoodImage').files[0];
    const foodStatus = null; // document.getElementById('editFoodStatus').value;
    console.log(foodPriceKg)
    if (!foodName || !foodPrice || !foodCategory) {
        Toastify({
            text: 'Iltimos, barcha majburiy maydonlarni to\'ldiring!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }
    let imageBase64 = null;
    if (foodImage) {
        imageBase64 = await fileToBase64(foodImage);
    }
    if (foodPriceKg) {
        foodPriceKg = parseInt(foodPriceKg)
    }

    try {
        const foodData = {
            name: foodName,
            price: parseInt(foodPrice),
            price_kg: parseInt(foodPriceKg),
            category_id: parseInt(foodCategory),
            description: foodDescription || null,
            status: foodStatus,
            image: imageBase64
        };

        const response = await window.go.handlers.App.UpdateFood(parseInt(foodId), foodData);

        console.log('Taom saqlandi:', response.data);
        Toastify({
            text: `"${foodName}" taomi muvaffaqiyatli saqlandi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const modal = bootstrap.Modal.getInstance(document.getElementById('editFoodModal'));
        modal.hide();

        // Taomlar ro'yxatini yangilash
        await loadAllFoods();

    } catch (error) {
        console.error('Taom saqlashda xatolik:', error);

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


// Taomlar ro'yxatini yangilash
async function refreshFoodsList() {
    await loadAllFoods();
}

// Status modal ochish (to'liq implementatsiya)
let currentFoodId = null;
let currentFoodName = null;
let currentFoodPrice = null;
let currentFoodCategory = null;
let currentFoodDescription = null;
let selectedStatus = null;

function openStatusModal(foodId) {
    let foodCard = document.getElementById(`foodCard${foodId}`);
    let foodName = foodCard.dataset.name;
    let foodPrice = foodCard.dataset.price;
    let foodStatus = foodCard.dataset.status;
    console.log('Status modal ochildi:', foodId, foodName, foodPrice, foodStatus);
    // Global o'zgaruvchilarni saqlash
    currentFoodId = foodId;
    currentFoodName = foodName;
    currentFoodPrice = foodPrice;
    selectedStatus = foodStatus;

    // Modal ma'lumotlarini to'ldirish
    document.getElementById('modalFoodName').textContent = foodName;
    document.getElementById('modalFoodPrice').textContent = `${formatPrice(foodPrice)} so'm`;

    // Joriy statusni tanlash
    updateStatusSelection(foodStatus);

    // Modal ochish
    const statusModal = new bootstrap.Modal(document.getElementById('statusModal'));
    statusModal.show();
}

// Status tanlash funksiyasi
function selectStatus(status) {
    selectedStatus = status;
    updateStatusSelection(status);
}

// Status tanlashni yangilash
function updateStatusSelection(status) {
    // Barcha status buttonlarini o'chirish
    document.querySelectorAll('.status-option').forEach(btn => {
        btn.classList.remove('active');
        btn.classList.remove('btn-success', 'btn-warning', 'btn-info', 'btn-secondary');
        // btn.classList.add('btn-outline-success', 'btn-outline-warning', 'btn-outline-info', 'btn-outline-secondary');
    });

    // Tanlangan statusni aktiv qilish
    const selectedButton = document.querySelector(`[data-status="${status}"]`);
    console.log(" selectedButton ", selectedButton)
    if (selectedButton) {
        selectedButton.classList.remove('btn-outline-success', 'btn-outline-warning', 'btn-outline-info', 'btn-outline-secondary');
        selectedButton.classList.add('active');

        // Status ga qarab rang berish
        if (status === 'active') {
            selectedButton.classList.add('btn-success');
        } else if (status === 'today_not') {
            selectedButton.classList.add('btn-danger');
        } else if (status === 'over') {
            selectedButton.classList.add('btn-warning');
        } else if (status === 'not_active') {
            selectedButton.classList.add('btn-secondary');
        }
    }
}

// Status saqlash funksiyasi
async function saveStatus() {
    if (selectedStatus && currentFoodId) {
        try {
            const foodData = {
                status: selectedStatus
            };

            const response = await window.go.handlers.App.UpdateFoodStatus(parseInt(currentFoodId), selectedStatus);

            console.log('Status saqlandi:', response);
            Toastify({
                text: `"${currentFoodName}" taomi statusi muvaffaqiyatli yangilandi!`,
                duration: 3000,
                gravity: 'top',
                className: "success",
                position: 'center',
                close: true,
            }).showToast();

            // Modal yopish
            const statusModal = bootstrap.Modal.getInstance(document.getElementById('statusModal'));
            statusModal.hide();

            // Taomlar ro'yxatini yangilash
            await loadAllFoods();

            // Ma'lumotlarni tozalash
            currentFoodId = null;
            currentFoodName = null;
            currentFoodPrice = null;
            selectedStatus = null;

        } catch (error) {
            console.error('Status saqlashda xatolik:', error);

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
}

// Status modaldan taomni tahrirlash
function editFoodFromStatusModal() {
    if (currentFoodId && currentFoodName) {
        // Avval taom ma'lumotlarini olish kerak
        getFoodDetails(currentFoodId).then(foodDetails => {
            if (foodDetails) {
                // Edit modal ochish
                openEditFoodModal(
                    foodDetails.id,
                    foodDetails.name,
                    foodDetails.price,
                    foodDetails.category_id,
                    foodDetails.description,
                    foodDetails.status,
                    foodDetails.price_kg,
                    foodDetails.image,
                );

                // Status modalni yopish
                const statusModal = bootstrap.Modal.getInstance(document.getElementById('statusModal'));
                statusModal.hide();
            }
        });
    }
}

function openFoodDeleteConfirm(source) {
    const confirmModalEl = document.getElementById('foodDeleteConfirmModal');
    const confirmCheckbox = document.getElementById('foodDeleteConfirmCheckbox');
    const confirmButton = document.getElementById('foodDeleteConfirmBtn');
    const confirmNameEl = document.getElementById('foodDeleteConfirmName');

    if (!confirmModalEl || !confirmCheckbox || !confirmButton) {
        Toastify({
            text: 'Tasdiqlash oynasini ochishda xatolik yuz berdi.',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    let foodId = null;
    let foodName = '';

    if (source === 'modal') {
        foodId = document.getElementById('editFoodId')?.value;
        foodName = document.getElementById('editFoodName')?.value || '';
    } else if (source === 'status') {
        foodId = currentFoodId;
        foodName = currentFoodName || '';
    }

    if (!foodId) {
        Toastify({
            text: 'O\'chirish uchun taom tanlanmagan.',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    confirmCheckbox.checked = false;
    confirmButton.disabled = true;
    confirmButton.dataset.foodId = foodId;
    confirmButton.dataset.source = source;

    if (confirmNameEl) {
        confirmNameEl.textContent = `"${foodName}"`;
    }

    const confirmModal = bootstrap.Modal.getOrCreateInstance(confirmModalEl);
    confirmModal.show();
}

function initFoodDeleteConfirm() {
    const confirmModalEl = document.getElementById('foodDeleteConfirmModal');
    const confirmCheckbox = document.getElementById('foodDeleteConfirmCheckbox');
    const confirmButton = document.getElementById('foodDeleteConfirmBtn');

    if (!confirmModalEl || !confirmCheckbox || !confirmButton) {
        return;
    }

    confirmCheckbox.addEventListener('change', function () {
        confirmButton.disabled = !this.checked;
    });

    confirmModalEl.addEventListener('hidden.bs.modal', function () {
        confirmCheckbox.checked = false;
        confirmButton.disabled = true;
        delete confirmButton.dataset.foodId;
        delete confirmButton.dataset.source;
    });

    confirmButton.addEventListener('click', handleFoodDeleteConfirm);
}

async function handleFoodDeleteConfirm() {
    const confirmButton = document.getElementById('foodDeleteConfirmBtn');
    const confirmModalEl = document.getElementById('foodDeleteConfirmModal');

    if (!confirmButton) {
        return;
    }

    const foodId = confirmButton.dataset.foodId;
    const source = confirmButton.dataset.source;

    if (!foodId) {
        Toastify({
            text: 'O\'chirish uchun taom tanlanmagan.',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    try {
        await window.go.handlers.App.DeleteFood(parseInt(foodId));

        console.log('Taom o\'chirildi:', foodId);
        Toastify({
            text: 'Taom muvaffaqiyatli o\'chirildi!',
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const confirmModal = bootstrap.Modal.getInstance(confirmModalEl);
        if (confirmModal) {
            confirmModal.hide();
        }

        if (source === 'modal') {
            const editModal = bootstrap.Modal.getInstance(document.getElementById('editFoodModal'));
            if (editModal) {
                editModal.hide();
            }
        } else if (source === 'status') {
            const statusModal = bootstrap.Modal.getInstance(document.getElementById('statusModal'));
            if (statusModal) {
                statusModal.hide();
            }
            currentFoodId = null;
            currentFoodName = null;
            currentFoodPrice = null;
            selectedStatus = null;
        }

        await loadAllFoods();
    } catch (error) {
        console.error('Taom o\'chirishda xatolik:', error);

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

// Taom ma'lumotlarini olish
async function getFoodDetails(foodId) {
    try {
        const response = await window.go.handlers.App.GetFoodByID(parseInt(foodId));
        return response;
    } catch (error) {
        console.error('Taom ma\'lumotlarini olishda xatolik:', error);
        return null;
    }
}

function initFoodPriceNumpad() {
    const numpad = document.getElementById('customNumpad');
    if (!numpad) {
        return;
    }

    const inputs = ['newFoodPrice', 'newFoodPriceKg', 'editFoodPrice', 'editFoodPriceKg']
        .map(id => document.getElementById(id))
        .filter(Boolean);

    if (!inputs.length) {
        return;
    }

    inputs.forEach(input => {
        input.setAttribute('inputmode', 'numeric');
        input.addEventListener('focus', () => {
            activePriceInput = input;
            showNumpadForInput(input, numpad);
        });
        input.addEventListener('blur', () => {
            scheduleHideNumpad(numpad);
        });
    });

    numpad.addEventListener('mouseenter', () => {
        if (hideNumpadTimer) {
            clearTimeout(hideNumpadTimer);
            hideNumpadTimer = null;
        }
    });

    numpad.addEventListener('mouseleave', () => {
        scheduleHideNumpad(numpad);
    });

    numpad.addEventListener('mousedown', (event) => {
        event.preventDefault();
    });

    numpad.addEventListener('touchstart', (event) => {
        event.preventDefault();
    }, { passive: false });

    numpad.querySelectorAll('.numpad-btn').forEach(button => {
        button.addEventListener('click', () => handleNumpadButtonClick(button));
    });

    ['resize', 'scroll'].forEach(eventName => {
        window.addEventListener(eventName, () => {
            if (activePriceInput && !numpad.classList.contains('d-none')) {
                positionNumpad(numpad, activePriceInput);
            }
        }, { passive: true });
    });

    const addModalEl = document.getElementById('addFoodModal');
    if (addModalEl) {
        addModalEl.addEventListener('hidden.bs.modal', () => hideNumpad(numpad));
    }

    const editModalEl = document.getElementById('editFoodModal');
    if (editModalEl) {
        editModalEl.addEventListener('hidden.bs.modal', () => hideNumpad(numpad));
    }
}

function showNumpadForInput(input, numpad) {
    if (hideNumpadTimer) {
        clearTimeout(hideNumpadTimer);
        hideNumpadTimer = null;
    }

    numpad.classList.remove('d-none');
    positionNumpad(numpad, input);
}

function positionNumpad(numpad, input) {
    const rect = input.getBoundingClientRect();
    const numpadWidth = numpad.offsetWidth || 230;
    const numpadHeight = numpad.offsetHeight || 260;

    let top = rect.bottom + 8;
    let left = rect.left;

    if (top + numpadHeight > window.innerHeight) {
        top = rect.top - numpadHeight - 8;
    }

    const maxLeft = window.innerWidth - numpadWidth - 16;
    const minLeft = 16;
    left = Math.min(Math.max(left, minLeft), Math.max(minLeft, maxLeft));

    numpad.style.top = `${Math.max(16, top)}px`;
    numpad.style.left = `${left}px`;
}

function scheduleHideNumpad(numpad) {
    if (hideNumpadTimer) {
        clearTimeout(hideNumpadTimer);
    }

    hideNumpadTimer = setTimeout(() => {
        hideNumpad(numpad);
    }, 120);
}

function hideNumpad(numpad) {
    if (!numpad) {
        return;
    }
    numpad.classList.add('d-none');
    activePriceInput = null;
}

function handleNumpadButtonClick(button) {
    if (!activePriceInput) {
        return;
    }

    const value = button.dataset.value;
    const action = button.dataset.action;
    const currentValue = activePriceInput.value || '';

    if (value === "0" && currentValue.length === 0) {
        return;
    }
    if (value !== undefined) {
        activePriceInput.value = currentValue + value;
    } else if (action === 'backspace') {
        activePriceInput.value = currentValue.slice(0, -1);
    } else if (action === 'clear') {
        activePriceInput.value = '';
    }

    const inputEvent = new Event('input', { bubbles: true });
    activePriceInput.dispatchEvent(inputEvent);

    activePriceInput.focus();
}

document.addEventListener('click', function (event) {
    const numpad = document.getElementById('customNumpad');
    if (!numpad || numpad.classList.contains('d-none')) {
        return;
    }

    const target = event.target;
    if (
        activePriceInput &&
        !activePriceInput.contains(target) &&
        !numpad.contains(target)
    ) {
        hideNumpad(numpad);
    }
}, true);
