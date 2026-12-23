# 💜 SAIRA – AI-Powered Mock Interview System

SAIRA (Smart AI Resume-based Interview Assistant) is an AI-powered mock interview platform designed to help students and job seekers prepare for technical and HR interviews.

Users can upload their resumes, receive interview questions based on their skills, answer questions using voice interaction, and receive automated feedback on their answers.
## 🌐 Live Demo

**Try SAIRA here:** https://saira-orpin.vercel.app/
## ✨ Features

- 📄 Resume PDF Upload
- 🔍 Resume Skill Extraction
- 🤖 Resume-Based Interview Question Generation
- 🎯 Multiple Difficulty Levels
- 🎤 Voice-Based Interview Interaction
- 🔊 AI Voice Questions and Responses
- ⏱️ Interview Timer
- 📊 Automated Answer Evaluation
- 📈 Interview Performance Dashboard
- 🗂️ Interview History Tracking
- 🔐 User Authentication

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

### AI Service
- Python
- FastAPI
- Resume Text Extraction
- Keyword Matching
- Answer Similarity Evaluation

## 🏗️ Project Architecture

```text
SAIRA/
│
├── frontend/       # React frontend
│
├── backend/        # Node.js and Express backend
│
├── ai-service/     # Python FastAPI service
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/zoyamuskan72-cell/SAIRA.git
cd SAIRA
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Configure your environment variables in a `.env` file according to your backend configuration.

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Setup AI Service

Open another terminal:

```bash
cd ai-service
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install the required Python dependencies and configure the environment.

Start the AI service:

```bash
python -m uvicorn main:app --reload
```

## 🎯 Project Objective

The main objective of SAIRA is to make interview preparation more accessible and interactive by combining resume analysis, automated question generation, voice interaction, and performance evaluation.

## 👩‍💻 Developer

Developed as a Computer Science Engineering project.
## 📸 Application Screenshots

### 🏠 Home Page
![SAIRA Home Page](screenshots/home.png)

### 📊 Dashboard
![SAIRA Dashboard](screenshots/dashboard.png)

### 🎤 Interview Interface
![SAIRA Interview](screenshots/interview.png)