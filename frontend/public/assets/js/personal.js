// Personal sahifasi JavaScript fayli
function initPersonal() {
    console.log('Personal sahifasi yuklandi');

    // Sahifa yuklanganda xodimlarni yuklash
    loadAllPersonal();

    // Rollarni yuklash
    loadRoles();
};

// Rollarni yuklash
async function loadRoles() {
    try {
        const response = await window.go.handlers.PersonalApp.GetRoles();
        console.log('Rollar yuklandi:', response);

        // Yangi xodim modalidagi rol selectini to'ldirish
        const roleSelect = document.getElementById('newEmployeeRole');
        if (roleSelect) {
            roleSelect.innerHTML = '<option value="">Lavozimni tanlang</option>';
            response.forEach(role => {
                const option = document.createElement('option');
                option.value = role.id;
                option.textContent = RoleTranslate(role.name);
                roleSelect.appendChild(option);
            });
        }

        // Tahrirlash modalidagi rol selectini ham to'ldirish
        const editRoleSelect = document.getElementById('editEmployeeRole');
        if (editRoleSelect) {
            editRoleSelect.innerHTML = '<option value="">Lavozimni tanlang</option>';
            response.forEach(role => {
                const option = document.createElement('option');
                option.value = role.id;
                option.textContent = RoleTranslate(role.name);
                editRoleSelect.appendChild(option);
            });
        }

        return response;
    } catch (error) {
        console.error('Rollarni yuklashda xatolik:', error);
        return [];
    }
}

function RoleTranslate(role_name) {
    const roleTranslations = {
        'admin': 'Admin',
        'manager': 'Manager',
        'waiter': 'Ofisant',
        'cashier': 'Kassir'
    };
    return roleTranslations[role_name] || role_name;
}

// Barcha xodimlarni olish va HTML ga joylashtirish
async function loadAllPersonal() {
    try {
        const response = await window.go.handlers.PersonalApp.GetPersonal();
        console.log('Xodimlar yuklandi:', response);

        // Xodimlarni HTML ga joylashtirish
        renderPersonal(response);

        return response;
    } catch (error) {
        console.error('Xodimlarni yuklashda xatolik:', error);

        // Xatolik bo'lsa, standart xodimlarni ko'rsatish
        const defaultPersonal = [];

        renderPersonal([]);

        return defaultPersonal;
    }
}

// Xodimlarni HTML ga joylashtirish
function renderPersonal(personalList) {
    const personalContainer = document.querySelector('.row.g-4');

    if (!personalContainer) {
        console.error('Personal container topilmadi');
        return;
    }

    // Container ni tozalash
    personalContainer.innerHTML = '';

    document.getElementById('personal-count').textContent = personalList.length;
    // Har bir xodim uchun card yaratish
    personalList.forEach(person => {
        const personalCard = createPersonalCard(person);
        personalContainer.appendChild(personalCard);
    });

    console.log(`${personalList.length} ta xodim HTML ga joylashtirildi`);
}

// Xodim card yaratish
function createPersonalCard(person) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';

    // Rol va ikonni belgilash
    const role = getPersonRole(person);
    const role_name = RoleTranslate(person.role);
    const iconClass = getPersonIconClass(role);
    const bgClass = getPersonBgClass(role);
    const cardClass = getPersonCardClass(role);
    let notActiveStyle = '';
    if (person.is_active === false) {
        notActiveStyle = 'opacity: 0.6; filter: grayscale(100%);';
    }

    // Xodim holatini belgilash
    const isActive = person.is_active !== false; // default true
    const statusBadge = isActive ?
        '<span class="badge bg-success position-absolute top-0 end-0 m-2">Faol</span>' :
        '<span class="badge bg-danger position-absolute top-0 end-0 m-2">Faol emas</span>';

    col.innerHTML = `
        <div class="card h-100 employee-card ${cardClass} position-relative" style="${notActiveStyle}"
        onclick="openEmployeeEditModal(${person.id}, '${person.first_name}', '${person.last_name || ''}', '${person.role_id || ''}', '${person.phone || ''}', '${person.username || ''}', ${isActive})">
            ${statusBadge}
            <div class="card-body text-center px-2 py-1">
                <div class="${bgClass} bg-gradient text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-1"
                 style="width: 50px; height: 50px;">
                    <i class="fas fa-${iconClass} fa-2x"></i>
                </div>
                <h5 class="card-title mb-1 ${getPersonTextClass(role)}">${person.first_name} ${person.last_name || ''}</h5>
                <p class="text-muted mb-1">${role_name}</p>
                </div>
                </div>
                `;

    // <div class="badge ${getBadgeClass(role)} fs-6">${role} huquqlari</div>
    return col;
}

// Xodim rolini belgilash
function getPersonRole(person) {
    if (person.role) return person.role;
    if (person.is_staff) return 'Manager';
    return 'Xodim';
}

// Xodim icon class ni belgilash
function getPersonIconClass(role) {
    const iconMap = {
        'admin': 'user-shield',
        'cashier': 'cash-register',
        'waiter': 'utensils',
        'Offisant': 'utensils',
        'Oshpaz': 'chef-hat',
        'Xodim': 'user',
        'Xodim2': 'user-tie'
    };
    return iconMap[role] || 'user';
}

// Xodim background rangini belgilash
function getPersonBgClass(role) {
    const bgMap = {
        'admin': 'bg-danger',
        'cashier': 'bg-warning',
        'waiter': 'bg-info',
        'Offisant': 'bg-success',
        'Oshpaz': 'bg-primary',
        'Xodim': 'bg-secondary'
    };
    return bgMap[role] || 'bg-secondary';
}

// Xodim card class ni belgilash
function getPersonCardClass(role) {
    console.log("Xodim card class:", role);
    const classMap = {
        'admin': 'admin-card',
        'Manager': 'admin-card',
        'Kassir': 'cashier-card'
    };
    return classMap[role] || '';
}

// Xodim text rangini belgilash
function getPersonTextClass(role) {
    const textMap = {
        'admin': 'text-danger',
        'Manager': 'text-warning',
        'Kassir': 'text-info'
    };
    return textMap[role] || '';
}

// Badge rangini belgilash
function getBadgeClass(role) {
    const badgeMap = {
        'admin': 'bg-danger',
        'cashier': 'bg-warning text-dark',
        'waiter': 'bg-info',
        'Offisant': 'bg-success',
        'Oshpaz': 'bg-primary',
        'Xodim': 'bg-secondary'
    };
    return badgeMap[role] || 'bg-secondary';
}

// Xodim tahrirlash modalini ochish
function openEmployeeEditModal(id, firstName, lastName, roleId, phone, username, isActive = true) {
    console.log('Xodim modal ochildi:', id, firstName, lastName, roleId, phone, username, isActive);

    let current_user_id = document.getElementById('user_id').value
    console.log(current_user_id)
    if (current_user_id == id) {
        document.getElementById('deleteEmployeeButton').disabled = true;
    } else {

        document.getElementById('deleteEmployeeButton').disabled = false;
    }
    // Modal maydonlarini to'ldirish
    document.getElementById('editEmployeeId').value = id;
    document.getElementById('editEmployeeFirstName').value = firstName;
    document.getElementById('editEmployeeLastName').value = lastName;
    document.getElementById('editEmployeeUsername').value = username;
    document.getElementById('editEmployeePhone').value = phone;
    document.getElementById('editEmployeeRole').value = roleId;

    // Switch button holatini o'rnatish
    const statusSwitch = document.getElementById('editEmployeeStatus');
    const statusLabel = document.getElementById('statusLabel');

    statusSwitch.checked = isActive;
    if (isActive) {
        statusLabel.textContent = 'Faol';
        statusLabel.className = 'text-success';
    } else {
        statusLabel.textContent = 'Faol emas';
        statusLabel.className = 'text-danger';
    }

    // Switch button uchun event listener qo'shish (old event listenerlarni olib tashlab)
    statusSwitch.removeEventListener('change', statusSwitchChangeHandler);
    statusSwitch.addEventListener('change', statusSwitchChangeHandler);

    // Modalni ochish
    const modal = new bootstrap.Modal(document.getElementById('employeeEditModal'));
    modal.show();
}

// Switch button change handler funksiyasi
function statusSwitchChangeHandler() {
    const statusLabel = document.getElementById('statusLabel');
    if (this.checked) {
        statusLabel.textContent = 'Faol';
        statusLabel.className = 'text-success';
    } else {
        statusLabel.textContent = 'Faol emas';
        statusLabel.className = 'text-danger';
    }
}

// Yangi xodim qo'shish modalini ochish
function openAddEmployeeModal() {
    console.log('Yangi xodim modal ochildi');

    // Formani tozalash
    document.getElementById('addEmployeeForm').reset();

    // Modalni ochish
    const modal = new bootstrap.Modal(document.getElementById('addEmployeeModal'));
    modal.show();
}

// Xodim o'zgarishlarini saqlash (UserUpdate sxemasiga mos)
async function saveEmployeeChanges() {
    const employeeId = document.getElementById('editEmployeeId').value;
    const firstName = document.getElementById('editEmployeeFirstName').value;
    const lastName = document.getElementById('editEmployeeLastName').value;
    const username = document.getElementById('editEmployeeUsername').value;
    const phone = document.getElementById('editEmployeePhone').value;
    const roleId = document.getElementById('editEmployeeRole').value;
    const password = document.getElementById('editEmployeePassword').value;
    const isActive = document.getElementById('editEmployeeStatus').checked;

    if (!firstName || !username || !phone) {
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

    try {
        // UserUpdate sxemasiga mos ma'lumotlar
        const personalData = {
            first_name: firstName,
            last_name: lastName || null,
            username: username,
            phone: phone,
            password: password,
            role_id: roleId ? parseInt(roleId) : null,
            is_active: isActive
        };

        const response = await window.go.handlers.PersonalApp.UpdatePersonal(parseInt(employeeId), personalData);

        console.log('Xodim saqlandi:', response);
        Toastify({
            text: `"${firstName} ${lastName}" xodim muvaffaqiyatli saqlandi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        const modal = bootstrap.Modal.getInstance(document.getElementById('employeeEditModal'));
        modal.hide();

        // Xodimlar ro'yxatini yangilash
        await refreshPersonalList();

    } catch (error) {
        console.error('Xodim saqlashda xatolik:', error);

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

// Xodimni o'chirish
async function deleteEmployee() {
    const employeeId = document.getElementById('editEmployeeId').value;
    const firstName = document.getElementById('editEmployeeFirstName').value;
    const lastName = document.getElementById('editEmployeeLastName').value;
    const fullName = `${firstName} ${lastName}`.trim();

    if (confirm(`"${fullName}" xodimini o'chirishni xohlaysizmi?\n\nEslatma: Bu amalni qaytarib bo'lmaydi!`)) {
        try {
            // API orqali xodimni o'chirish
            await window.go.handlers.PersonalApp.DeletePersonal(parseInt(employeeId));

            console.log('Xodim o\'chirildi:', employeeId, fullName);
            Toastify({
                text: `"${fullName}" xodim muvaffaqiyatli o'chirildi!`,
                duration: 3000,
                gravity: 'top',
                className: "success",
                position: 'center',
                close: true,
            }).showToast();

            const modal = bootstrap.Modal.getInstance(document.getElementById('employeeEditModal'));
            modal.hide();

            // Xodimlar ro'yxatini yangilash
            await refreshPersonalList();

        } catch (error) {
            console.error('Xodim o\'chirishda xatolik:', error);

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

// Yangi xodim qo'shish (UserCreate sxemasiga mos)
async function addNewEmployee() {
    const firstName = document.getElementById('newEmployeeFirstName').value;
    const lastName = document.getElementById('newEmployeeLastName').value;
    const username = document.getElementById('newEmployeeUsername').value;
    const phone = document.getElementById('newEmployeePhone').value;
    const password = document.getElementById('newEmployeePassword').value;
    const roleId = document.getElementById('newEmployeeRole').value;

    if (!firstName || !username || !phone || !password || !roleId) {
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

    try {
        // UserCreate sxemasiga mos ma'lumotlar
        const personalData = {
            first_name: firstName,
            last_name: lastName || null,
            username: username,
            phone: phone,
            password: password,
            role_id: parseInt(roleId),
            is_active: true
        };

        const response = await window.go.handlers.PersonalApp.CreatePersonal(personalData);

        console.log("Yangi xodim qo'shildi:", response);
        Toastify({
            text: `"${firstName} ${lastName}" xodim muvaffaqiyatli qo'shildi!`,
            duration: 3000,
            gravity: 'top',
            className: "success",
            position: 'center',
            close: true,
        }).showToast();

        // Modalni yopish
        const modal = bootstrap.Modal.getInstance(document.getElementById('addEmployeeModal'));
        modal.hide();

        // Xodimlar ro'yxatini yangilash
        await refreshPersonalList();

    } catch (error) {
        console.error('Xodim qo\'shishda xatolik:', error);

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

// Xodimlar ro'yxatini yangilash
async function refreshPersonalList() {
    await loadAllPersonal();
}
