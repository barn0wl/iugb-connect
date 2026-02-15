# IUGB Connect

A campus resource and knowledge-sharing platform for IUGB students.

## 🎯 Project Overview

**IUGB Connect** is a centralized web platform where IUGB students can:
- Review and rate teachers/courses with tips for success
- Share past exam papers and study materials
- Access club information and event announcements
- Connect via integrated WhatsApp group links

## 🚀 Tech Stack

### Frontend
- **React** with TypeScript
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **React Router** (navigation)
- **Axios** (HTTP client)
- **React Query** (data fetching)

### Backend
- **FastAPI** (Python web framework)
- **SQLAlchemy** (ORM)
- **Alembic** (database migrations)
- **SQLite** (database for development)
- **JWT** (authentication)
- **Pydantic** (data validation)

## 📦 Project Structure

```
iugb-connect/
├── frontend/          # React application
├── backend/           # FastAPI application
├── SETUP_GUIDE.md    # Detailed setup instructions
└── README.md         # This file
```

## 🛠️ Setup & Installation

**See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.**

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd iugb-connect
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

3. **Frontend Setup** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## 🎯 MVP Features (Priority Order)

### Phase 1: Core Infrastructure (Weeks 1-2)
- [x] Project setup
- [ ] User authentication (IUGB email only)
- [ ] Basic UI layout and navigation
- [ ] Database schema design

### Phase 2: Teacher Reviews (Weeks 3-4)
- [ ] Teacher/course listing
- [ ] Review submission and display
- [ ] Rating system (1-5 stars)
- [ ] Search and filter functionality

### Phase 3: Document Sharing (Weeks 5-6)
- [ ] File upload (PDF)
- [ ] Past exam paper repository
- [ ] Document categorization by course
- [ ] Download functionality

### Phase 4: Community Features (Weeks 7-8)
- [ ] Club directory
- [ ] Event announcements
- [ ] WhatsApp group links integration

### Phase 5: Polish & Moderation (Weeks 9-10)
- [ ] Content moderation (flagging system)
- [ ] User reputation/upvotes
- [ ] Bug fixes and UI improvements
- [ ] Documentation and deployment

## 👥 Development Team

- **Developer:** [Your Name]
- **Advisor:** [Advisor Name]
- **University:** IUGB (International University of Grand-Bassam)

## 📝 Development Timeline

**Start Date:** [Your Start Date]  
**Presentation Date:** [Your End Date]  
**Duration:** 10 weeks (2.5 months)

## 🤝 Contributing

This is a capstone project. Contributions are currently limited to the development team.

## 📄 License

This project is for academic purposes as part of a university capstone requirement.

## 📧 Contact

For questions or feedback, contact: [Your IUGB Email]

---

**Status:** 🚧 In Development - MVP Phase