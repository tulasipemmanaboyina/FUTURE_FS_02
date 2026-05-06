# 🚀 ClientFlow – Freelance CRM (Mini Client Management System)

A full-stack CRM (Client Relationship Management) application built using the MERN stack to manage client leads efficiently.

This system allows businesses, freelancers, and agencies to track incoming leads, manage their status, and convert them into clients.

---

## 📌 Features

### 🔐 Authentication

* Admin registration & login (JWT-based)
* Secure API access

### 📊 Dashboard

* View total leads
* Track:

  * New leads
  * Contacted leads
  * Converted leads
* Pie chart showing leads by source

### ➕ Lead Management

* Add new leads
* View all leads in card format
* Update lead status (New → Contacted → Converted)
* Delete leads (remove spam/fake entries)

### 🎯 UI/UX

* Dark gradient admin dashboard
* Card-based layout (clean and modern)
* Sidebar navigation
* Responsive design

---

## 🛠️ Tech Stack

### Frontend

* React.js
* CSS (Custom styling)
* Chart.js (for analytics)

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### Authentication

* JWT (JSON Web Token)

---

## 📂 Project Structure

```
client/
  ├── src/
  │   ├── pages/
  │   ├── components/
  │   ├── api/
  │   └── index.css

backend/
  ├── models/
  ├── routes/
  ├── middleware/
  ├── config/
  └── server.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/clientflow-crm.git
cd clientflow-crm
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
```

Create `.env` file:

```
MONGO_URI=mongodb://127.0.0.1:27017/crm
JWT_SECRET=your_secret_key
PORT=5000
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Setup Frontend

```
cd client
npm install
npm start
```

---

## 🔗 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Leads

* GET `/api/leads`
* POST `/api/leads`
* PUT `/api/leads/:id/status`
* DELETE `/api/leads/:id`

---

## 🎯 How It Works

1. Admin registers/logs in
2. Adds new leads from dashboard
3. Leads are stored in MongoDB
4. Admin updates lead status
5. Converts leads into clients

---

## 💡 Real-World Use

This project simulates how:

* Freelancers track client inquiries
* Agencies manage potential clients
* Businesses organize sales pipelines

---

## 📸 Screenshots

(Add your screenshots here)

* Login Page
* Dashboard
* Leads Page

---

## 👩‍💻 Author

**Tulasi Pemmanaboyina**

---

## 📢 Future Improvements

* Edit lead functionality
* Follow-up reminders
* Email integration
* Search & filters
* Analytics dashboard

---

## ⭐ Conclusion

This project demonstrates full-stack development skills including:

* CRUD operations
* API integration
* Authentication
* UI design
* Real-world business logic

---
