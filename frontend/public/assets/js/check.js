async function checkCompany() {
    const response = await fetch(`http://localhost:8080/api/check`, {
        method: "GET",
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        },
    });

    const data = await response.json();
    console.log(data)
    console.log(data?.error)
    console.log(data?.error == "Unauthorized, please login")
    if (data?.error == "Unauthorized, please login") {
        document.getElementById('navbar').style.display = 'none'
        loadPage("/pages/login.html");
        return;
    }

    if (data?.code == 0) {
        document.getElementById('navbar').style.display = 'none'
        loadPage("/pages/block_page.html");
        return;
    }

    // davomi shu yerda
    const company = data.company;
    const osmatch = data.osmatch;

    // Преобразуем дату из ответа и сегодняшнюю дату
    const deactivatedDate = new Date(company.DeactivatedDate);
    const today = new Date();

    // Сравнение дат
    if (deactivatedDate <= today) {
        document.getElementById('navbar').style.display = 'none'
        loadPage("/pages/block_page.html");
        return;
    }

    // Проверка osmatch
    if (!osmatch) {
        document.getElementById('navbar').style.display = 'none'
        loadPage("/pages/error.html");
        return;
    }

    // Если всё ок — можно продолжить загрузку основной страницы
    return true;
}
