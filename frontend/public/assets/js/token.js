// Tokenni saqlash
function saveToken(token) {
    localStorage.setItem("auth_token", token);
  }
  
  // Tokenni olish
  function getToken() {
    return localStorage.getItem("auth_token");
  }
  
  // Tokenni o‘chirish (logout uchun)
  function removeToken() {
    localStorage.removeItem("auth_token");
  }
  