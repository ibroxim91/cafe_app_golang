function reloadCompany() {
    const refreshBtn = document.querySelector('.btn-refresh');

    if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
            const originalContent = refreshBtn.innerHTML;
            refreshBtn.disabled = true;
            refreshBtn.innerHTML = '<i class="fa fa-spinner fa-spin me-2"></i> Tekshirilmoqda...';

            // API orqali serverga so'rov qilish
            axios.get('http://localhost:8080/api/check-subscription')
                .then(function (response) {
                    // Agar to'lov qilingan bo'lsa va server ruxsat bersa
                    if (response.data.success || response.status === 200) {
                        let data = response.data;
                        let deactivatedDate = data.deactivated_date;
                        let success = data.success;

                        if (success) {
                            if (deactivatedDate) {
                                const compdeactivatedDate = new Date(deactivatedDate);
                                const today = new Date();

                                // Сравнение дат
                                if (compdeactivatedDate <= today) {
                                    document.getElementById('navbar').style.display = 'none'
                                    document.getElementById('a').innerHTML = 'Obuna muddati uzaytirilmagan!';
                                    return;
                                } else {
                                    loadPage("/pages/login.html");
                                }

                            }
                        }

                    } else {
                        // Agar hali ham bloklangan bo'lsa
                        alert(response.data.detail)
                        // window.location.reload();
                    }
                })
                .catch(function (error) {
                    console.error('Xatolik yuz berdi:', error);
                    // Xatolik bo'lsa ham sahifani yangilaymiz, balki server ishlab ketgandir
                    // window.location.reload();
                    refreshBtn.disabled = false;
                    refreshBtn.innerHTML = originalContent;
                })
                .finally(function () {
                    refreshBtn.disabled = false;
                    refreshBtn.innerHTML = originalContent;
                });
        });
    }
}

