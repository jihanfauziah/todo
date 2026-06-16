# 📋 Todo API - Laravel Backend

REST API untuk aplikasi Todo List menggunakan Laravel + MySQL.

## Endpoint API

| Method | Endpoint         | Deskripsi           |
|--------|-----------------|---------------------|
| GET    | /api/todos       | Ambil semua todo    |
| POST   | /api/todos       | Tambah todo baru    |
| GET    | /api/todos/{id}  | Ambil todo by ID    |
| PUT    | /api/todos/{id}  | Update todo         |
| DELETE | /api/todos/{id}  | Hapus todo          |

## Cara Setup

```bash
# 1. Clone & install dependencies
composer install

# 2. Salin file env
cp .env.example .env

# 3. Generate app key
php artisan key:generate

# 4. Setting database di .env
DB_DATABASE=todo_db
DB_USERNAME=root
DB_PASSWORD=your_password

# 5. Buat database (di MySQL)
CREATE DATABASE todo_db;

# 6. Jalankan migrasi
php artisan migrate

# 7. Jalankan server
php artisan serve
```

API berjalan di: http://localhost:8000
