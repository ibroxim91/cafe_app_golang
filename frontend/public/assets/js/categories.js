// Kategoriyalar sahifasi JavaScript fayli
function initCategories() {
    console.log('Kategoriyalar sahifasi yuklandi');

    // Sahifa yuklanganda kategoriyalarni yuklash
    loadAllCategories();
}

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
            background: linear-gradient(90deg, #17a2b8 0%, #138496 100%);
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
            element.style.boxShadow = '0 0 20px rgba(23,162,184,0.5)';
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


// Barcha kategoriyalarni olish va HTML ga joylashtirish
async function loadAllCategories() {
    try {
        const response = await window.go.main.App.GetCategories()
        console.log('Kategoriyalar yuklandi:', response);

        // Kategoriyalarni HTML ga joylashtirish
        renderCategories(response);

        return response;
    } catch (error) {
        console.error('Kategoriyalarni yuklashda xatolik:', error);

        // Xatolik bo'lsa, standart kategoriyalarni ko'rsatish
        const defaultCategories = [
            { id: 1, name: 'Fast Food', description: 'Tez tayyorlanadigan taomlar' },
            { id: 2, name: 'Pizza', description: 'Pizza turli xillari' },
            { id: 3, name: 'Salatlar', description: 'Sog\'lom salatlar' },
            { id: 4, name: 'Ichimliklar', description: 'Sovuq va issiq ichimliklar' },
            { id: 5, name: 'Shirinliklar', description: 'Shirin taomlar' },
            { id: 6, name: 'Grill', description: 'Grill taomlar' }
        ];

        renderCategories(defaultCategories);

        return defaultCategories;
    }
}

// Kategoriyalarni HTML ga joylashtirish
function renderCategories(categoriesList) {
    const categoriesContainer = document.getElementById('categoriesContainer');

    if (!categoriesContainer) {
        console.error('Kategoriyalar container topilmadi');
        return;
    }

    // Container ni tozalash
    categoriesContainer.innerHTML = '';

    // "Barchasi" kategoriyasini qo'shish
    const allCategoryButton = createCategoryButton({
        id: 0,
        name: 'Barchasi',
        description: 'Barcha taomlar'
    }, true);
    categoriesContainer.appendChild(allCategoryButton);

    // Har bir kategoriya uchun button yaratish
    categoriesList.forEach(category => {
        const categoryButton = createCategoryButton(category, false);
        categoriesContainer.appendChild(categoryButton);
    });

    console.log(`${categoriesList.length} ta kategoriya HTML ga joylashtirildi`);
}

// Kategoriya button yaratish
function createCategoryButton(category, isActive = false) {
    const button = document.createElement('a');
    button.href = '#';
    button.className = `category-btn btn btn-outline-info m-1 ${isActive ? 'active' : ''}`;
    button.setAttribute('data-category-id', category.id);

    // Kategoriya ikonini belgilash
    const iconClass = getCategoryIconClass(category.name, category.icon);



    button.innerHTML = `
        <i class="fas fa-${iconClass} me-2"></i>
        ${category.name}
        
    `;

    // Short press uchun - foodlarni filtrlash
    button.onclick = function (e) {
        e.preventDefault();
        selectCategory(category.id, category.name);
    };

    // Long press uchun - edit/delete modal ochish (faqat "Barchasi" emas kategoriyalar uchun)
    if (category.id !== 0) {
        addLongPressListener(button, (e) => {


            // Edit modal ochish
            openEditCategoryModal(category.id, category.name, category.description || '', category.icon || '');
        }, 600);
    }

    return button;
}

// Kategoriya ikonini belgilash
function getCategoryIconClass(categoryName, categoryIcon = null) {
    // Agar kategoriyada ikon maydoni bo'lsa, uni ishlatish
    if (categoryIcon) {
        return categoryIcon;
    }

    const iconMap = {
        'Barchasi': 'utensils',
        'Fast Food': 'bread-slice',
        'Pizza': 'pizza-slice',
        'Salatlar': 'leaf',
        'Ichimliklar': 'glass-whiskey',
        'Shirinliklar': 'ice-cream',
        'Grill': 'fire',
        'Lavash': 'bread-slice',
        'Burger': 'hamburger',
        'Salat': 'leaf',
        'Pizza': 'pizza-slice'
    };

    // Kategoriya nomini kichik harflarga o'tkazib, ikonni qidirish
    const normalizedName = categoryName.toLowerCase();
    for (const [key, value] of Object.entries(iconMap)) {
        if (key.toLowerCase() === normalizedName) {
            return value;
        }
    }

    return 'utensils'; // Standart ikon
}

// Kategoriyani tanlash
function selectCategory(categoryId, categoryName) {
    console.log('Kategoriya tanlandi:', categoryId, categoryName);

    // Barcha kategoriya buttonlaridan active class ni olib tashlash
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Tanlangan kategoriya buttoniga active class qo'shish
    const selectedButton = document.querySelector(`[data-category-id="${categoryId}"]`);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    // Taomlarni kategoriya bo'yicha filtrlash
    filterFoodsByCategory(categoryId, categoryName);
}


// Yangi kategoriya qo'shish modalini ochish
function openAddCategoryModal() {
    console.log('Yangi kategoriya modal ochildi');

    // Formani tozalash
    document.getElementById('addCategoryForm').reset();

    // Modalni ochish
    const modal = new bootstrap.Modal(document.getElementById('addCategoryModal'));
    modal.show();
}

// Yangi kategoriya qo'shish
async function addNewCategory() {
    const categoryName = document.getElementById('newCategoryName').value;
    // const categoryIcon = document.getElementById('newCategoryIcon').value;
    // const categoryDescription = document.getElementById('newCategoryDescription').value;
    // const isDefaultCategory = document.getElementById('newCategoryDefault').checked;

    if (!categoryName) {
        Toastify({
            text: 'Iltimos, kategoriya nomini kiriting!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    try {
        const categoryData = {
            name: categoryName,
            // description: categoryDescription || null,
            // default_category: isDefaultCategory,
            // icon: categoryIcon // Yangi qo'shilgan ikon maydoni
        };

        const response = await window.go.main.App.CreateCategory(categoryData);

        console.log("Yangi kategoriya qo'shildi:", response);
        Toastify({
            text: `"${categoryName}" kategoriyasi muvaffaqiyatli qo'shildi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        // Modalni yopish
        const modal = bootstrap.Modal.getInstance(document.getElementById('addCategoryModal'));
        modal.hide();

        // Kategoriyalar ro'yxatini yangilash
        await refreshCategoriesList();

    } catch (error) {
        console.error('Kategoriya qo\'shishda xatolik:', error);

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

// Kategoriyani tahrirlash modalini ochish
function openEditCategoryModal(categoryId, categoryName, categoryDescription, categoryIcon = '') {
    console.log('Kategoriya tahrirlash modal ochildi:', categoryId, categoryName);

    // Modal maydonlarini to'ldirish
    document.getElementById('editCategoryId').value = categoryId;
    document.getElementById('editCategoryName').value = categoryName;
    document.getElementById('editCategoryDescription').value = categoryDescription || '';
    // document.getElementById('editCategoryIcon').value = categoryIcon || 'utensils';

    // Modalni ochish
    const modal = new bootstrap.Modal(document.getElementById('editCategoryModal'));
    modal.show();
}

// Kategoriya o'zgarishlarini saqlash
async function saveCategoryChanges() {
    const categoryId = document.getElementById('editCategoryId').value;
    const categoryName = document.getElementById('editCategoryName').value;
    const categoryDescription = document.getElementById('editCategoryDescription').value;
    const categoryIcon = null;

    if (!categoryName) {
        Toastify({
            text: 'Iltimos, kategoriya nomini kiriting!',
            duration: 3000,
            gravity: 'top',
            className: "danger",
            position: 'center',
            close: true,
        }).showToast();
        return;
    }

    try {
        const categoryData = {
            name: categoryName,
            description: categoryDescription || null,
            icon: categoryIcon
        };

        const response = await window.go.main.App.UpdateCategory(parseInt(categoryId), categoryData);

        console.log('Kategoriya saqlandi:', response.data);
        Toastify({
            text: `"${categoryName}" kategoriyasi muvaffaqiyatli saqlandi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const modal = bootstrap.Modal.getInstance(document.getElementById('editCategoryModal'));
        modal.hide();

        // Kategoriyalar ro'yxatini yangilash
        await refreshCategoriesList();

    } catch (error) {
        console.error('Kategoriya saqlashda xatolik:', error);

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

// Kategoriyani o'chirish
async function deleteCategory(categoryId, categoryName) {
    if (confirm(`"${categoryName}" kategoriyasini o'chirishni xohlaysizmi?\n\nEslatma: Bu kategoriyadagi barcha taomlar ham o'chiriladi!`)) {
        try {
            await window.go.main.App.DeleteCategory(parseInt(categoryId));

            console.log('Kategoriya o\'chirildi:', categoryId, categoryName);
            Toastify({
                text: `"${categoryName}" kategoriyasi muvaffaqiyatli o'chirildi!`,
                duration: 3000,
                gravity: 'top',
                className: "success",
                position: 'center',
                close: true,
            }).showToast();

            // Kategoriyalar ro'yxatini yangilash
            await refreshCategoriesList();

        } catch (error) {
            console.error('Kategoriya o\'chirishda xatolik:', error);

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

// Modal dan kategoriyani o'chirish
async function deleteCategoryFromModal() {
    const categoryId = document.getElementById('editCategoryId').value;
    const categoryName = document.getElementById('editCategoryName').value;

    if (confirm(`"${categoryName}" kategoriyasini o'chirishni xohlaysizmi?\n\nEslatma: Bu kategoriyadagi barcha taomlar ham o'chiriladi!`)) {
        try {
            await window.go.main.App.DeleteCategory(parseInt(categoryId));

            console.log('Kategoriya o\'chirildi:', categoryId, categoryName);
            Toastify({
                text: `"${categoryName}" kategoriyasi muvaffaqiyatli o'chirildi!`,
                duration: 3000,
                gravity: 'top',
                className: "success",
                position: 'center',
                close: true,
            }).showToast();

            // Modalni yopish
            const modal = bootstrap.Modal.getInstance(document.getElementById('editCategoryModal'));
            modal.hide();

            // Kategoriyalar ro'yxatini yangilash
            await refreshCategoriesList();

        } catch (error) {
            console.error('Kategoriya o\'chirishda xatolik:', error);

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

// Kategoriyalar ro'yxatini yangilash
async function refreshCategoriesList() {
    await loadAllCategories();
}

// Kategoriya nomini o'zbek tiliga tarjima qilish
function translateCategoryName(categoryName) {
    const translations = {
        'Fast Food': 'Fast Food',
        'Pizza': 'Pizza',
        'Salatlar': 'Salatlar',
        'Ichimliklar': 'Ichimliklar',
        'Shirinliklar': 'Shirinliklar',
        'Grill': 'Grill',
        'Lavash': 'Lavash',
        'Burger': 'Burger',
        'Salat': 'Salat'
    };

    return translations[categoryName] || categoryName;
}

