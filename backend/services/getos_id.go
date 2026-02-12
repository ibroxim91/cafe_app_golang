package services

import (
	"os"
)

// getOSID – mashina hostname’ni qaytaradi
func GetOSID() string {
	hostname, err := os.Hostname()
	if err != nil {
		return "unknown"
	}
	return hostname
}
