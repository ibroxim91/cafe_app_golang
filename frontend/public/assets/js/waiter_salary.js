
let currentWaiterSumma = 0;
let currentWaiterSummaType = "procent";

let IndividualWaiterSumma = 0;
let IndividualWaiterSummaType = "procent";

function initWaiterSalary() {
    loadGlobalSettings();


    // Global settings form submission
    document.getElementById('globalSettingsForm').addEventListener('submit', function (e) {
        e.preventDefault();
        saveGlobalSettings();
    });

    // Individual settings checkbox change
    document.getElementById('useGlobalSettings').addEventListener('change', function () {
        const amountInput = document.getElementById('individualAmount');
        const typeSelect = document.getElementById('individualType');

        if (this.checked) {
            amountInput.disabled = true;
            typeSelect.disabled = true;
            amountInput.value = currentWaiterSumma;
            typeSelect.value = currentWaiterSummaType;
        } else {
            amountInput.value = IndividualWaiterSumma;
            typeSelect.value = IndividualWaiterSummaType;
            amountInput.disabled = false;
            typeSelect.disabled = false;
        }
    });
}

async function loadGlobalSettings() {
    try {
        const response = await window.go.handlers.CompanyApp.GetCompany();
        const data = response;

        if (data) {
            document.getElementById('globalAmount').value = data.waiter_summa || '';
            document.getElementById('globalType').value = data.waiter_summa_type || 'percentage';
            currentWaiterSumma = data.waiter_summa || 0;
            currentWaiterSummaType = data.waiter_summa_type || 'procent';
            loadWaiters();
        }
    } catch (error) {
        console.error('Global sozlamalarni yuklashda xatolik:', error);
    }
}

async function saveGlobalSettings() {
    const amount = document.getElementById('globalAmount').value;
    const type = document.getElementById('globalType').value;

    // if (!amount || amount <= 0) {
    //     showAlert('globalSettingsAlert', 'danger', 'Komissiya miqdorini to\'g\'ri kiriting!');
    //     return;
    // }

    try {
        let data = {
            waiter_summa: parseInt(amount),
            waiter_summa_type: type
        }
        const response = await window.go.handlers.CompanyApp.SetGlobalWaiterSumma(data)




        if (response.ok) {
            currentWaiterSumma = parseInt(amount);
            currentWaiterSummaType = type;
            showAlert('globalSettingsAlert', 'success', 'Umumiy sozlamalar muvaffaqiyatli saqlandi!');
            loadWaiters(); // Refresh waiters list
        } else {
            showAlert('globalSettingsAlert', 'danger', 'Sozlamalarni saqlashda xatolik yuz berdi!');
        }
    } catch (error) {
        console.error('Global sozlamalarni saqlashda xatolik:', error);
        showAlert('globalSettingsAlert', 'danger', 'Sozlamalarni saqlashda xatolik yuz berdi!');
    }
}

async function loadWaiters() {
    document.getElementById('waitersLoading').style.display = 'block';
    document.getElementById('waitersList').innerHTML = '';
    document.getElementById('noWaiters').style.display = 'none';

    try {
        const response = await window.go.handlers.PersonalApp.GetPersonal();
        const waiters = response;

        if (waiters && waiters.length > 0) {
            renderWaiters(waiters);
        } else {
            document.getElementById('noWaiters').style.display = 'block';
        }
    } catch (error) {
        console.error('Offisantlarni yuklashda xatolik:', error);
        showAlert('globalSettingsAlert', 'danger', 'Offisantlarni yuklashda xatolik yuz berdi!');
    } finally {
        document.getElementById('waitersLoading').style.display = 'none';
    }
}

function renderWaiters(waiters) {
    const waitersList = document.getElementById('waitersList');
    waitersList.innerHTML = '';

    waiters.forEach(waiter => {
        if (waiter.role != 'waiter') {
            return;
        }
        const card = document.createElement('div');
        card.className = 'waiter-card';
        let induvidialSalary = null;
        const salaryType = waiter.waiter_summa_type || currentWaiterSummaType;
        const salaryAmount = waiter.waiter_summa || currentWaiterSumma;
        if (waiter.waiter_summa_type && waiter.waiter_summa) {
            induvidialSalary = 'text-danger';
        } else {
            induvidialSalary = 'text-success';
        }
        const salaryText = getSalaryText(salaryAmount, salaryType);

        card.innerHTML = `
            <div class="waiter-info">
                <div class="text-start">
                    <small class="text-muted">ID: ${waiter.id}</small>
                </div>
                <div>
                    <h5 class="waiter-name">${waiter.first_name} ${waiter.last_name}</h5>
                    <p class="waiter-role">Offisant</p>
                </div>
                
            </div>
            
            <div class="salary-info">
                <div>
                    <span class="current-salary ${induvidialSalary}">${salaryText}</span>
                </div> 
                <!-- <div>
                    <span class="salary-type type-${salaryType}">${getSalaryTypeText(salaryType)}</span>
                </div> -->
            </div>
            
            <div class="waiter-actions">
                <button class="btn btn-outline-primary btn-sm"
                 onclick="editIndividualSalary(${waiter.id}, '${waiter.first_name} ${waiter.last_name}',
                  ${salaryAmount}, '${salaryType}')">
                    <i class="fas fa-edit me-1"></i>
                    
                </button>
                <button class="btn btn-outline-success btn-sm" onclick="viewWaiterStats(${waiter.id})">
                    <i class="fas fa-chart-line me-1"></i>
                    
                </button>
            </div>
        `;

        waitersList.appendChild(card);
    });
}

function getSalaryText(amount, type) {
    if (type === 'default') {
        return 'Standart sozlamalar';
    } else if (type === 'procent') {
        return `${amount}% har bir buyurtmadan`;
    } else if (type === 'fixed') {
        return `${amount} so'm har bir buyurtmadan`;
    }
    return 'Sozlanmagan';
}

function getSalaryTypeText(type) {
    switch (type) {
        case 'procent': return 'Foiz';
        case 'fixed': return 'Aniq Summa';
        case 'default': return 'Standart';
        default: return 'Sozlanmagan';
    }
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('uz-UZ', {
        style: 'currency',
        currency: 'UZS',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount).replace('UZS', "so'm");
}

function editIndividualSalary(waiterId, waiterName, currentAmount, currentType) {
    document.getElementById('waiterId').value = waiterId;
    document.getElementById('waiterName').textContent = waiterName;
    document.getElementById('individualAmount').value = currentAmount;
    document.getElementById('individualType').value = currentType;
    document.getElementById('useGlobalSettings').checked = currentType === 'default';

    // Update the current waiter salary values
    IndividualWaiterSumma = currentAmount;
    IndividualWaiterSummaType = currentType;

    // Trigger change event to handle disabled state
    document.getElementById('useGlobalSettings').dispatchEvent(new Event('change'));

    // Clear any previous alerts
    document.getElementById('salaryModalAlert').innerHTML = '';

    // Show modal
    new bootstrap.Modal(document.getElementById('salaryModal')).show();
}

async function saveIndividualSalary() {
    const waiterId = document.getElementById('waiterId').value;
    const amount = document.getElementById('individualAmount').value;
    const type = document.getElementById('individualType').value;
    const useGlobal = document.getElementById('useGlobalSettings').checked;

    // if (!useGlobal && (!amount || amount <= 0)) {
    //     showAlert('salaryModalAlert', 'danger', 'Komissiya miqdorini to\'g\'ri kiriting!');
    //     return;
    // }

    try {

        let data = {
            WaiterID: parseInt(waiterId),
            Amount: useGlobal ? 0 : parseFloat(amount),
            AmountType: useGlobal ? 'default' : type
        }

        console.log();
        console.log();
        console.log("data ", data);
        console.log();
        console.log();
        console.log();
        console.log();
        const response = await window.go.handlers.CompanyApp.SetWaiterSalary(data);

        if (response.ok) {
            showAlert('salaryModalAlert', 'success', 'Shaxsiy sozlamalar muvaffaqiyatli saqlandi!');
            setTimeout(() => {
                bootstrap.Modal.getInstance(document.getElementById('salaryModal')).hide();
                loadWaiters();
            }, 1500);
        } else {
            showAlert('salaryModalAlert', 'danger', 'Sozlamalarni saqlashda xatolik yuz berdi!');
        }
    } catch (error) {
        console.error('Shaxsiy sozlamalarni saqlashda xatolik:', error);
        showAlert('salaryModalAlert', 'danger', 'Sozlamalarni saqlashda xatolik yuz berdi!');
    }
}

function viewWaiterStats(waiterId) {
    window.location.href = `/waiter-stats/${waiterId}`;
}

function showAlert(elementId, type, message) {
    const alertDiv = document.getElementById(elementId);
    alertDiv.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    // Auto dismiss after 5 seconds
    setTimeout(() => {
        const alert = alertDiv.querySelector('.alert');
        if (alert) {
            bootstrap.Alert.getOrCreateInstance(alert).close();
        }
    }, 5000);
}