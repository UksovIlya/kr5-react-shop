package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
	"sync/atomic"
)

type Order struct {
	Name      string `json:"name"`
	Email     string `json:"email"`
	Phone     string `json:"phone"`
	Product   string `json:"product"`
	Comment   string `json:"comment"`
	Agreement bool   `json:"agreement"`
}

var lastOrderID atomic.Int64

func getProducts(w http.ResponseWriter, r *http.Request) {
	data, err := os.ReadFile("../public/products.json")
	if err != nil {
		http.Error(w, "не удалось прочитать товары", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.Write(data)
}

func createOrder(w http.ResponseWriter, r *http.Request) {
	var order Order
	body := http.MaxBytesReader(w, r.Body, 1<<16)
	if err := json.NewDecoder(body).Decode(&order); err != nil {
		http.Error(w, "некорректный JSON", http.StatusBadRequest)
		return
	}
	if len([]rune(strings.TrimSpace(order.Name))) < 2 || !strings.Contains(order.Email, "@") ||
		order.Phone == "" || order.Product == "" || !order.Agreement {
		http.Error(w, "заполните обязательные поля", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]int64{"id": lastOrderID.Add(1)})
}

func main() {
	http.HandleFunc("GET /api/products", getProducts)
	http.HandleFunc("POST /api/orders", createOrder)
	log.Println("Сервер: http://localhost:8080")
	log.Fatal(http.ListenAndServe("localhost:8080", nil))
}
