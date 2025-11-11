# 🍔 Food Delivery Backend — NestJS + PostgreSQL

A full-featured food delivery backend built with **NestJS** and **TypeORM**.

---

## 🚀 Features

### 👤 Authentication & Roles
- Register & Login with JWT
- Role-based access:
  - **Customer** – place and view orders  
  - **Owner** – manage restaurants & menus  
  - **Rider** – manage deliveries  

---

### 🍽 Restaurant & Menu Management (for Owners)
- Create / Update / Delete restaurants  
- Create / Update / Delete menu items (each linked to a restaurant)  
- Owner can only manage their own data  

---

### 🛒 Order Functionality (for Customers)
- View restaurants & menus  
- Place orders (mock payment)  
- View order history  
- Order includes:
  - Delivery status (pending, accepted, picked_up, delivered)
  - Assigned delivery rider info  

---

### 🛵 Delivery Management (for Riders)
- View available (unassigned) orders  
- Accept one order at a time  
- Update delivery status  
- View active deliveries  
- View delivery history  

---

## ⚙️ Tech Stack
- **NestJS** (TypeScript)
- **TypeORM** (PostgreSQL)
- **JWT Auth**
- **Role-Based Guards**
- **Swagger API Docs**

---

## 🧩 Installation

```bash
git clone <your-repo-url>
cd food-delivery-backend
npm install
cp .env.example .env
npm run start:dev
