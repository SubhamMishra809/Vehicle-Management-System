# 🚗 Vehicle Management System

A full-stack **Vehicle Rental Management System** developed using **Spring Boot**, **Spring Security (JWT)**, **React.js**, and **PostgreSQL**. This application allows users to browse and book vehicles, manage bookings, make payments, and enables administrators to efficiently manage users, vehicles, and booking operations.

---

# ✨ Features

## 👤 User Module

- User Registration & Login
- JWT Authentication & Authorization
- Forgot Password using Email OTP
- View & Update Profile
- Browse Available Vehicles
- Search Vehicles by City
- Book Vehicles
- View Booking History
- Cancel Bookings
- QR Code Payment
- Payment Confirmation
- Email Notifications

---

## 👨‍💼 Admin Module

- Automatic Default Admin Creation
- Add New Vehicles
- Update Vehicle Details
- Upload Vehicle Images
- Change Vehicle Status
- View All Vehicles
- View All Users
- Block / Unblock Users
- View All Bookings
- Update Booking Status
- Dashboard Statistics

---

# 🛠 Tech Stack

## Backend

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven

## Frontend

- React.js
- Vite
- Axios
- React Router DOM

## Database

- PostgreSQL

## Tools

- Eclipse IDE
- VS Code
- Postman
- Git
- GitHub

---

# 🔐 Authentication

- JWT Token Based Authentication
- Role-Based Authorization
- User Authentication
- Admin Authentication
- Password Encryption using BCrypt

---

# 📂 Project Structure

```
Vehicle-Management
│
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com.example.Vehicle_Management
│   │   │       ├── Controller
│   │   │       ├── DTO
│   │   │       ├── Model
│   │   │       ├── Repository
│   │   │       ├── Security
│   │   │       ├── Service
│   │   │       ├── DataInitializer.java
│   │   │       └── VehicleManagementApplication.java
│   │   │
│   │   └── resources
│   │       ├── application.properties
│   │       ├── static
│   │       └── templates
│
├── pom.xml
├── README.md
└── .gitignore
```

---

# 🚀 Getting Started

## 1️⃣ Clone Repository

```bash
git clone https://github.com/SubhamMishra809/Vehicle-Management.git
```

```bash
cd Vehicle-Management
```

---

## 2️⃣ Create PostgreSQL Database

Create a database named

```
vehicle
```

---

## 3️⃣ Configure Database & Email

Update the following properties in **application.properties**

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/vehicle
spring.datasource.username=YOUR_DATABASE_USERNAME
spring.datasource.password=YOUR_DATABASE_PASSWORD

spring.mail.username=YOUR_EMAIL@gmail.com
spring.mail.password=YOUR_GMAIL_APP_PASSWORD
```

> **Note:** Never commit your real database password or Gmail App Password to GitHub.

---

## 4️⃣ Run Backend

```bash
mvn spring-boot:run
```

or simply run

```
VehicleManagementApplication.java
```

from your IDE.

---

## 5️⃣ Run Frontend

```bash
npm install
```

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

Backend runs on

```
http://localhost:8080
```

---

# 👑 Default Admin

On the **first application startup**, the project automatically creates a default administrator account.

Email

```
admin@example.com
```

Password

```
Admin@123
```

After logging in, you can manage vehicles, users, and bookings from the Admin Dashboard.

---

# 📸 Screenshots

You can add screenshots here.

Example

```
images/
    login.png
    register.png
    home.png
    vehicles.png
    booking.png
    dashboard.png
```

Then display them like

```markdown
## Login

![Login](images/login.png)
```

---

# 🔮 Future Enhancements

- Razorpay / Stripe Payment Gateway
- Vehicle Reviews & Ratings
- Advanced Vehicle Search & Filters
- Booking Reports
- SMS Notifications
- Docker Support
- Cloud Deployment (AWS / Azure)
- Microservices Architecture

---

# 🤝 Contributing

Contributions are welcome.

1. Fork this repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

# 👨‍💻 Author

**Subham Mishra**

GitHub

https://github.com/SubhamMishra809

LinkedIn

https://www.linkedin.com/in/subham-mishra-37b666313/

---

# 📄 License

This project is developed for learning, educational, and portfolio purposes.

Feel free to use and modify this project for learning.

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.