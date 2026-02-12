async function login() {

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const alertBox = document.getElementById("alertBox-login");

  try {
    const response = await fetch(`http://localhost:8080/auth/access`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      const errorData = await response.json();
      alertBox.textContent = errorData.error || "Login xatosi!";
      alertBox.style.display = "block";
      return;
    }

    const data = await response.json();
    // Tokenni localStorage ga saqlash
    localStorage.setItem("auth_token", data.access_token);
    await checkCompany();
    document.getElementById('navbar').style.display = 'block'
    // Keyingi sahifaga yo‘naltirish
    loadPage("/pages/index.html")
  } catch (err) {
    alertBox.textContent = "Server bilan bog‘lanishda xatolik!";
    alertBox.style.display = "block";
  }

}


