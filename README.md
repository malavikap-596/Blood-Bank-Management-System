# 🩸 Blood Bank Management System

A modern **Blood Bank Management System** built using **Next.js 15, TypeScript, Prisma ORM, and MySQL**. This full-stack web application enables efficient management of blood donors, blood donations, inventory, reports, and donor eligibility through a responsive and user-friendly admin dashboard.

---

## 🚀 Features

### 📊 Dashboard
- Real-time dashboard statistics
- Total registered donors
- Total donations recorded
- Recent donors list
- Eligible donor finder
- Quick navigation panel

### 👥 Donor Management
- Add new donors
- View all donors
- Update donor information
- Delete donors
- Blood group classification

### 🩸 Donation Management
- Record blood donations
- Donation history
- Automatic donor linking
- Real-time updates

### 📦 Blood Inventory
- Automatic inventory generation
- Blood group-wise stock summary
- Live inventory updates
- Total blood units calculation

### 📈 Reports
- Total donors
- Total donations
- Total blood units
- Blood inventory summary
- Donation history
- Printable reports

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|----------|
| Next.js 15 | Full Stack Framework |
| React | Frontend |
| TypeScript | Type Safety |
| Prisma ORM | Database ORM |
| MySQL | Database |
| XAMPP | Local MySQL Server |
| CSS (Inline Styling) | User Interface |

---

# 📂 Project Structure

```
blood-bank-management-system
│
├── prisma
│   ├── schema.prisma
│   └── seed.ts
│
├── src
│   ├── app
│   │   ├── admin
│   │   ├── api
│   │   └── page.tsx
│   │
│   ├── lib
│   └── components
│
├── public
├── package.json
├── tsconfig.json
└── README.md
```

---

# 🗄 Database Schema

### Tables

- Donor
- Donation
- Inventory

### Relationships

```
Donor
   │
   │ 1
   │
   └──────────∞ Donation

Inventory
↑
Automatically updated
after every donation
```

---

# ⚙ Installation

## Clone the repository

```bash
git clone https://github.com/yourusername/blood-bank-management-system.git
```

```bash
cd blood-bank-management-system
```

---

## Install dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a `.env` file in the project root.

```env
DATABASE_URL="mysql://root:@localhost:3306/bloodbank"
```

---

## Push Prisma Schema

```bash
npx prisma db push
```

---

## Seed Database

```bash
npx tsx prisma/seed.ts
```

---

## Start Development Server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

The application automatically reloads whenever changes are made to the source code.

---

# 📡 API Modules

- `/api/dashboard`
- `/api/donors`
- `/api/donations`
- `/api/inventory`

---

# ✨ Key Functionalities

- Full CRUD Operations
- REST APIs using Next.js Route Handlers
- Prisma ORM Integration
- Relational Database Design
- Automatic Inventory Updates
- Dynamic Dashboard
- Donation Tracking
- Blood Group Management
- Donor Eligibility Calculation
- Responsive Admin Panel

---

# 📸 Screenshots

Add screenshots of:

- Dashboard
- Donor Management
- Donation Management
- Inventory
- Reports

---

# 📚 Learn More

To learn more about the technologies used in this project, visit:

- **Next.js Documentation**  
  https://nextjs.org/docs

- **Learn Next.js**  
  https://nextjs.org/learn

- **Prisma Documentation**  
  https://www.prisma.io/docs

- **MySQL Documentation**  
  https://dev.mysql.com/doc/

---

# 🚀 Deployment

This project can be deployed on:

- Vercel
- Railway
- Render
- VPS / Cloud Server

For deploying with Vercel:

https://nextjs.org/docs/app/building-your-application/deploying

---

# 🎯 Learning Outcomes

This project demonstrates practical experience with:

- Full Stack Web Development
- Next.js App Router
- TypeScript
- React
- Prisma ORM
- MySQL Database
- REST API Development
- CRUD Operations
- Database Relationships
- State Management
- Dynamic Data Rendering
- Responsive UI Design

---

# 🔮 Future Improvements

- User Authentication
- JWT Login
- Role-Based Access Control
- Blood Request Module
- Hospital Management
- Email Notifications
- SMS Alerts
- Charts & Analytics
- Export Reports (PDF / Excel)
- Search & Filters
- Dark Mode

---

# 👨‍💻 Author

**Malavika P**

B.Tech Computer Science Engineering

Interested in Full Stack Development, Artificial Intelligence, Machine Learning, and Data Science.

---

## ⭐ If you found this project useful, please consider giving it a star!