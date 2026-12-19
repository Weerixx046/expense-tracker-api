# Expense & Budget Tracker API

RESTful API สำหรับบันทึกรายรับ-รายจ่าย จัดการหมวดหมู่ และสรุปยอดรายเดือน พัฒนาด้วย **Node.js, Express.js และ MySQL 8.0** โดยแยกโครงสร้างแบบ Layered Architecture พร้อมระบบยืนยันตัวตนด้วย **JWT**, **Automated Tests** และ **GitLab CI/CD**

## Features

- **Authentication & Authorization:** สมัครสมาชิกและเข้าสู่ระบบด้วย `bcrypt` + `JWT` แยกข้อมูลตาม `user_id` ทุก Endpoint
- **Categories Management:** CRUD หมวดหมู่รายรับ/รายจ่าย (`income` / `expense`)
- **Transactions Management:** CRUD รายการธุรกรรม พร้อมตรวจสอบความถูกต้องของข้อมูลและเชื่อมกับหมวดหมู่ (`LEFT JOIN`)
- **Filtering & Pagination:** กรองข้อมูลตาม `type`, `category_id`, ช่วงวันที่ (`start_date`–`end_date`) และแบ่งหน้า (`page`, `limit`)
- **Monthly Summary:** สรุปยอดรายรับ รายจ่าย และคงเหลือประจำเดือนด้วย SQL Aggregation (`SUM(CASE WHEN ...)`)
- **Testing & CI/CD:** Automated Unit & Security Tests (Jest + Supertest), `Dockerfile`, และ GitLab CI/CD Pipeline (`test` -> `build`)

## Tech Stack

- **Runtime & Framework:** Node.js, Express.js
- **Database:** MySQL 8.0 (`mysql2/promise`, Prepared Statements)
- **Authentication:** JSON Web Token (`jsonwebtoken`), `bcrypt`
- **Testing:** Jest, Supertest
- **DevOps:** Docker, Docker Compose, GitLab CI/CD

## Project Structure

```text
expense-tracker-api/
├── src/
│   ├── config/          # MySQL connection pool
│   ├── controllers/     # HTTP request & response handling
│   ├── middlewares/     # JWT authentication middleware
│   ├── repositories/    # SQL queries
│   ├── routes/          # API route definitions
│   ├── services/        # Business logic & validation
│   └── app.js           # Express app setup
├── tests/               # Jest & Supertest suites
├── server.js            # Server entry point
├── Dockerfile
├── docker-compose.yml   # MySQL 8.0 + phpMyAdmin
└── .gitlab-ci.yml       # CI pipeline (test & build)
```

## Getting Started

### 1. Start Database (Docker)

```bash
docker compose up -d
```

- **MySQL:** `127.0.0.1:3306`
- **phpMyAdmin:** `http://localhost:8080` (User: `root`, Password: `rootpassword`)

### 2. Configure Environment Variables

สร้างไฟล์ `.env` ที่หน้าสุดของโปรเจค:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASS=rootpassword
DB_NAME=expense_tracker
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

### 3. Install & Run

```bash
npm install
npm run dev
```

ตรวจสอบสถานะได้ที่ `GET http://localhost:3000/health`

## Running Tests

```bash
npm test
```

## API Endpoints

### Health
| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/health` | No | ตรวจสอบสถานะ Server และ MySQL |

### Auth
| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | No | สมัครสมาชิก |
| `POST` | `/api/auth/login` | No | เข้าสู่ระบบและรับ JWT Token |
| `GET` | `/api/auth/me` | Bearer | ดูข้อมูลโปรไฟล์ผู้ใช้ปัจจุบัน |

### Categories
| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/categories` | Bearer | สร้างหมวดหมู่ใหม่ |
| `GET` | `/api/categories` | Bearer | ดึงหมวดหมู่ทั้งหมดของผู้ใช้ |
| `GET` | `/api/categories/:id` | Bearer | ดึงหมวดหมู่ตาม ID |
| `PUT` | `/api/categories/:id` | Bearer | แก้ไขหมวดหมู่ |
| `DELETE` | `/api/categories/:id` | Bearer | ลบหมวดหมู่ |

### Transactions
| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/transactions` | Bearer | สร้างรายการรายรับ/รายจ่าย |
| `GET` | `/api/transactions` | Bearer | ดึงรายการทั้งหมดพร้อมชื่อหมวดหมู่ |
| `GET` | `/api/transactions/search` | Bearer | กรองข้อมูล (`type`, `category_id`, `start_date`, `end_date`) และแบ่งหน้า (`page`, `limit`) |
| `GET` | `/api/transactions/summary` | Bearer | สรุปยอดรายเดือน (`month`, `year`) |
| `GET` | `/api/transactions/:id` | Bearer | ดึงรายการตาม ID |
| `PUT` | `/api/transactions/:id` | Bearer | แก้ไขรายการ |
| `DELETE` | `/api/transactions/:id` | Bearer | ลบรายการ |

## CI/CD Pipeline

ทุกครั้งที่ Push โค้ดขึ้น GitLab ตัว `.gitlab-ci.yml` จะทำงาน 2 ขั้นตอนอัตโนมัติ:
1. **`test_job`** — ติดตั้ง dependencies (`npm ci`) และรัน `npm test`
2. **`build_docker_job`** — ทดสอบสร้าง Docker image ด้วย `Dockerfile`
