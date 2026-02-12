function initCompanyData() {
    const saveBtn = document.getElementById('saveBtn');
    const editBtn = document.getElementById('editBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const form = document.getElementById('companyForm');
    const inputs = form.querySelectorAll('input, textarea');
    const logoInput = document.getElementById('companyLogoInput');
    const logoPreview = document.getElementById('logoPreview');

    // API dan kompaniya ma'lumotlarini olish va formga joylashtirish
    let companyData = null;

    async function loadCompanyData() {
        try {
            const response = await window.go.handlers.CompanyApp.GetCompany();
            if (response) {
                companyData = response;

                // Form maydonlarini to'ldirish
                document.getElementById('companyName').value = companyData.name || '';
                document.getElementById('companyAddress').value = companyData.address || '';
                document.getElementById('companyEmail').value = companyData.email || '';
                document.getElementById('companyPhone').value = companyData.phone || '';
                document.getElementById('companyDescription').value = companyData.description || '';

                // Logo rasmni ko'rsatish
                if (companyData.logo) {
                    logoPreview.src = companyData.logo;
                } else {
                    logoPreview.src = '/static/images/no_logo.jpeg';
                }
            } else {
                console.error('Kompaniya ma\'lumotlarini olishda xatolik:', response.status);
                Toastify({
                    text: "Ma'lumotlarni yuklashda xatolik yuz berdi!",
                    duration: 3000,
                    gravity: 'top',
                    className: "danger",
                    position: 'center',
                    close: true,
                }).showToast();
            }
        } catch (error) {
            console.error('API so\'rovida xatolik:', error);
            Toastify({
                text: "Serverga ulanishda xatolik!",
                duration: 3000,
                gravity: 'top',
                className: "danger",
                position: 'center',
                close: true,
            }).showToast();
        }
    }

    // Sahifa yuklanganda ma'lumotlarni yuklash
    loadCompanyData();

    editBtn.addEventListener('click', function () {
        inputs.forEach(input => input.disabled = false);
        logoInput.style.display = 'block';
        saveBtn.style.display = 'inline-block';
        cancelBtn.style.display = 'inline-block';
        editBtn.style.display = 'none';
    });

    cancelBtn.addEventListener('click', function () {
        inputs.forEach(input => input.disabled = true);
        logoInput.style.display = 'none';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
        editBtn.style.display = 'inline-block';

        // API dan olgan ma'lumotlarni qaytarish
        if (companyData) {
            document.getElementById('companyName').value = companyData.name || '';
            document.getElementById('companyAddress').value = companyData.address || '';
            document.getElementById('companyEmail').value = companyData.email || '';
            document.getElementById('companyPhone').value = companyData.phone || '';
            document.getElementById('companyDescription').value = companyData.description || '';

            // Logo previewni eski holatga qaytarish
            if (companyData.logo) {
                logoPreview.src = companyData.logo;
            } else {
                logoPreview.src = '/assets/images/no_logo.jpeg';
            }
        }

        // Logo inputni tozalash
        logoInput.value = '';
    });

    logoInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (ev) {
                logoPreview.src = ev.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('companyName').value,
            address: document.getElementById('companyAddress').value,
            email: document.getElementById('companyEmail').value,
            phone: document.getElementById('companyPhone').value,
            description: document.getElementById('companyDescription').value,
        };

        console.log();
        console.log(formData);
        console.log();

        // Fayl inputi (logo) ni ham FormData ga qo'shiladi
        if (logoInput.files[0]) {
            formData.set('logo', logoInput.files[0]);
        }

        try {
            const response = await window.go.handlers.CompanyApp.UpdateCompany(formData);
            console.log(response);

            if (response) {
                Toastify({
                    text: "Ma'lumotlar saqlandi!",
                    duration: 3000,
                    gravity: 'top',
                    className: "success",
                    position: 'center',
                    close: true,
                }).showToast();

                // Ma'lumotlarni qayta yuklash
                await loadCompanyData();
            } else {
                Toastify({
                    text: "Xatolik yuz berdi!",
                    duration: 3000,
                    gravity: 'top',
                    className: "danger",
                    position: 'center',
                    close: true,
                }).showToast();
            }
        } catch (error) {
            console.error('API so\'rovida xatolik:', error);
            Toastify({
                text: "Serverga ulanishda xatolik!",
                duration: 3000,
                gravity: 'top',
                className: "danger",
                position: 'center',
                close: true,
            }).showToast();
        }

        // Inputlarni yana disable qilish
        inputs.forEach(input => input.disabled = true);
        logoInput.style.display = 'none';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
        editBtn.style.display = 'inline-block';
    });
};