# ResumeCraft – AI Resume Builder

ResumeCraft is a web-based resume builder project designed to help users create, preview, and download professional resumes with ease.

The application allows users to enter their personal information, education, work experience, projects, skills, and certifications. The information is stored in MongoDB and displayed in a structured resume preview that can be downloaded as a PDF.

The project is being developed with the goal of incorporating AI-powered features to help users improve their resume content.

## Project Screenshots

### 1. Homepage
![ResumeCraft Homepage](screenshots/homepage.png)
![ResumeCraft Homepage](screenshots/homepage2.png)

### 2. Resume Builder Form
![Resume Builder Form](screenshots/form.png)

### 3. Resume Preview
![Resume Preview](screenshots/preview.png)
![File Save](screenshots/savefile.png)

## Features

- Clean and responsive landing page.
- Resume form to collect personal and professional information.
- Backend API built with Node.js and Express.js.
- MongoDB integration to store resume information.
- Resume retrieval using a unique resume ID.
- Structured resume preview.
- Download resume as PDF using the browser's print functionality.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Nodemon
- MongoDB Atlas

## Project Structure

```text
ResumeCraft/
│
├── backend/
│   ├── models/
│   │   └── Resume.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   ├── resume.html
│   ├── preview.html
│   ├── style.css
│   ├── script.js
│   ├── resume.js
│   └── preview.js
│
├── screenshots/
│   ├── homepage.png
│   ├── resume-form.png
│   └── resume-preview.png
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to run ResumeCraft on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Git](https://git-scm.com/)
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/dabre-rodney/ResumeCraft.git
```

### 2. Navigate to the Project

```bash
cd ResumeCraft
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the example value with your own MongoDB Atlas connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the Backend Server

From inside the `backend` folder, run:

```bash
node server.js
```

Alternatively, if you want to use Nodemon:

```bash
npx nodemon server.js
```

The backend server will run at:

```text
http://localhost:5000
```

### 6. Open the Frontend

Open the `frontend` folder in Visual Studio Code.

Use the Live Server extension to launch `index.html` in your browser.

You can now start creating resumes using ResumeCraft.

## Current Development Status

ResumeCraft currently supports:

- Resume information collection.
- Backend API integration.
- MongoDB data storage and retrieval.
- Resume preview generation.
- PDF download through browser printing.

## Future Improvements

The following features are planned for future development:

- AI-powered resume summary generation.
- AI-assisted improvement of work experience and project descriptions.
- Multiple professional resume templates.
- Additional resume customization options.
- Improved PDF generation and formatting.
- User authentication and resume management.
- Deployment for public access.

## Author

**Rodney Dabre**

- GitHub: [@dabre-rodney](https://github.com/dabre-rodney)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/dabrerodney/)

---

*ResumeCraft is an ongoing learning and development project. More features and improvements will be added as development progresses.*