<div align="center">

# 🎯 TechQuiz

### Technical Quiz & Practice Platform

Practice technical MCQs, test your knowledge, and track your progress.

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)

<br>

[🌐 Live Demo](https://techquiz-6btu.onrender.com) · [📂 GitHub Repository](https://github.com/kamal-exe33/TechQuiz)

</div>

---

## 📌 Overview

TechQuiz is a full-stack technical quiz and practice platform designed to help students improve their programming and computer science fundamentals through interactive multiple-choice questions.

Users can create an account, practice different technical subjects, receive instant feedback, and monitor their performance through a personalized dashboard.

The application uses a Node.js and Express.js backend with MongoDB Atlas for secure authentication and persistent data storage.

## ✨ Features

- 🔐 **User Authentication** – Register and log in using email and password or Google Sign-In.
- 🔒 **Secure Password Handling** – Password hashing using bcrypt.
- 📚 **Seven Quiz Categories** – Practice questions from different technical subjects.
- 🔀 **Randomized Questions** – Questions and answer options are shuffled.
- ⏱️ **Timed Quiz Sessions** – 30 seconds available for each question.
- ✅ **Instant Feedback** – Identify correct and incorrect answers during the quiz.
- 📊 **Automatic Evaluation** – Server-side score and percentage calculation.
- 🏆 **Performance Tracking** – View quiz statistics and category-wise performance.
- 💾 **Cloud-Based History** – Quiz attempts are saved to MongoDB.
- 👤 **Personal Dashboard** – Access recent attempts and learning progress.
- 📧 **Password Recovery** – Reset forgotten passwords through email.
- 📱 **Responsive Design** – Accessible across desktop and mobile screens.

## 📖 Quiz Categories

| Category | Questions |
|---|---:|
| HTML | 10 |
| CSS | 10 |
| JavaScript | 10 |
| C Programming | 10 |
| Python | 10 |
| DBMS | 10 |
| Data Structures & Algorithms | 10 |
| **Total** | **70** |

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6) | Frontend functionality |
| Node.js | Backend runtime environment |
| Express.js | Server and REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object data modeling |
| bcryptjs | Password hashing |
| JSON Web Token (JWT) | User authentication |
| Google Identity Services | Google Sign-In |
| Nodemailer | Password recovery emails |

## ⚙️ Application Architecture

TechQuiz follows a client-server architecture.

1. **Frontend:** HTML, CSS, and JavaScript manage the user interface and quiz interactions.
2. **Backend:** Node.js and Express.js handle authentication, quiz sessions, question delivery, answer validation, and result processing.
3. **Database:** MongoDB Atlas stores user accounts, quiz sessions, and quiz attempts.
4. **Authentication:** JWT-based authentication uses HTTP-only cookies. Google Sign-In is also supported.

Quiz questions are maintained on the server, and results are evaluated by the backend before being stored in the database.

## 📁 Project Structure

```text
TechQuiz/
│
├── data/
│   └── questions.js
│
├── models/
│   ├── QuizAttempt.js
│   ├── QuizSession.js
│   └── User.js
│
├── public/
│   ├── account.html
│   ├── dashboard.html
│   ├── dashboard.css
│   ├── dashboard.js
│   ├── index.html
│   ├── reset-password.html
│   ├── script.js
│   └── style.css
│
├── routes/
│   ├── authRoutes.js
│   └── quizRoutes.js
│
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to set up and run TechQuiz on your local machine.


### 📋 Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Google Cloud project with Google Identity Services configured
- SMTP credentials for password recovery emails


### 1. 📥 Clone the Repository

```bash
git clone https://github.com/kamal-exe33/TechQuiz.git
```

### 2. 📂 Navigate to the Project Directory

```bash
cd TechQuiz
```

### 3. 📦 Install Dependencies

```bash
npm install
```
### 4. 🔑 Environment Configuration

Create a `.env` file in the project root and configure the required variables:

`MONGODB_URI`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `EMAIL_USER`, `EMAIL_PASS`, `PORT`, `NODE_ENV`, and `BASE_URL`.

**Note:** Never upload your `.env` file or expose sensitive credentials publicly.

### 5. ▶️ Start the Application

```bash
npm start
```

Open your browser and visit:

`http://localhost:3000`

---
## 💾 Data Storage

TechQuiz uses **MongoDB Atlas** for secure and persistent cloud-based data storage.

The application stores:

- 👤 **User Accounts:** User names, email addresses, hashed passwords, and authentication details.
- 📝 **Quiz Attempts:** Quiz category, score, percentage, and attempt history.
- ⏳ **Quiz Sessions:** Active quiz sessions, question progress, and submission status.

Mongoose is used to manage database models and interact with MongoDB.

Quiz data is associated with individual user accounts, allowing users to access their progress after logging in from different devices.


## ☁️ Deployment

TechQuiz is deployed using **Render**, with **MongoDB Atlas** providing cloud database services.

### 🌐 Deployment Configuration

| Service | Platform |
|---|---|
| Application Hosting | Render |
| Backend Runtime | Node.js |
| Database | MongoDB Atlas |
| Deployment Region | Singapore |

### 🚀 Live Application

**[Open TechQuiz](https://techquiz-6btu.onrender.com)**

### ⚙️ Deployment Process

1. Project source code is maintained in GitHub.
2. The GitHub repository is connected to Render.
3. Render installs the required dependencies.
4. Environment variables are configured in the Render dashboard.
5. Render starts the application using `npm start`.
6. The application connects to MongoDB Atlas for persistent data storage.

---

## 🔮 Future Scope

- 📚 **Expanded Question Bank:** Add more technical questions and subjects.
- 🎯 **Difficulty Levels:** Introduce beginner, intermediate, and advanced modes.
- 🏆 **Global Leaderboard:** Display rankings based on quiz performance.
- 📅 **Daily Challenges:** Introduce daily practice questions and learning goals.
- 📈 **Advanced Analytics:** Provide detailed performance reports and progress insights.
- 🎖️ **Achievement System:** Introduce badges and milestones for learning progress.

---

## 👨‍💻 Author

**Kamal Rajput**

B.Tech — Computer Science Engineering / Information Technology

---

<div align="center">

**Practice. Learn. Improve. 🚀**

</div>