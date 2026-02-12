package services

import (
	"errors"
	"time"
	"github.com/golang-jwt/jwt/v5"
    "strings"
    "cafe-app/backend/models"
    "cafe-app/backend/repository"
    "cafe-app/backend/config"
    "github.com/gin-gonic/gin"
	"github.com/alexedwards/argon2id"
)

var jwtKey = []byte("supersecretkey") // config orqali olish tavsiya etiladi

// Claims – token ichida saqlanadigan ma'lumotlar
type Claims struct {
	UserID uint `json:"user_id"`
	jwt.RegisteredClaims
}

// Token yaratish
func GenerateToken(userID uint) (string, error) {
	expirationTime := time.Now().Add(24 * time.Hour) // 1 kunlik token
	claims := &Claims{
		UserID: userID,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(jwtKey)
}

// Tokenni tekshirish
func VerifyToken(tokenStr string) (*Claims, error) {
	claims := &Claims{}
	tkn, err := jwt.ParseWithClaims(tokenStr, claims, func(token *jwt.Token) (interface{}, error) {
		return jwtKey, nil
	})

	if err != nil || !tkn.Valid {
		return nil, errors.New("invalid or expired token")
	}
	return claims, nil
}






// getCurrentUserFromToken – request ichidan tokenni olib, userni qaytaradi
func GetCurrentUserFromToken(c *gin.Context) (*models.User, error) {
    // Authorization headerni olish
    authHeader := c.GetHeader("Authorization")
    if authHeader == "" {
        return nil, errors.New("authorization header required")
    }

    // "Bearer <token>" formatini ajratish
    tokenStr := strings.TrimPrefix(authHeader, "Bearer ")

    // Tokenni tekshirish
    claims, err := VerifyToken(tokenStr)
    if err != nil {
        return nil, err
    }

    // DB’dan userni olish
    user, err := repository.GetUserByID(claims.UserID)
    if err != nil {
        return nil, err
    }

    return user, nil
}





func Login(username, password string) (string, error) {
    var user models.User
    if err := config.DB.Where("username = ?", username).First(&user).Error; err != nil {
        return "", errors.New("user not found")
    }

    // Parolni tekshirish (argon2)
    match, err := argon2id.ComparePasswordAndHash(password, user.HashedPassword)
    if err != nil {
        return "", errors.New("error verifying password")
    }
    if !match {
        return "", errors.New("invalid password")
    }

    // Token yaratish
    return GenerateToken(user.ID)
}

