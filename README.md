# Full Stack Developer Portfolio

A responsive personal portfolio built with the MERN stack to showcase my technical skills, professional experience, projects, education, and certifications. The application includes a backend-powered contact form for professional opportunities and collaborations.

## Tech Stack

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, JavaScript, Tailwind CSS, Vite |
| Backend | Node.js, Express.js, REST API |
| Database | MongoDB, Mongoose |
| UI and Icons | Lucide React, React Icons |
| Tools | Git, GitHub, npm |

## Features

- Responsive single-page portfolio with section navigation.
- Dedicated skills, projects, experience, education, and certification sections.
- Animated UI components and interactive technology badges.
- Resume download and social profile links.
- Floating WhatsApp and contact buttons.
- Contact form with client-side and server-side validation feedback.
- Backend integration for storing contact messages in MongoDB.
- Contact rate-limiting and centralized error-handling middleware.
- Reduced-motion support and accessible form controls.

## Project Structure

```text
My-Portfolio/
├── client/
│   ├── public/
│   │   ├── images/
│   │   └── resume.pdf
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── data/
│   │   ├── sections/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (compatible with the project's Vite version)
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance

### 1. Clone the repository

Copy the HTTPS clone URL from the GitHub repository's **Code** menu and run:

```bash
git clone YOUR_REPOSITORY_URL
cd My-Portfolio
```

### 2. Install backend dependencies

```bash
cd server
npm ci
```

Create a `server/.env` file and configure the MongoDB connection, server port, and allowed frontend origin using the variable names expected by `server/config/db.js`, `server/app.js`, and `server/server.js`.

### 3. Install frontend dependencies

From the project root:

```bash
cd client
npm ci
```

Create a `client/.env` file. Set the backend API URL using the variable expected by `src/services/contactService.js`. To enable the WhatsApp button, configure:

```env
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```

Replace the placeholder with a public professional contact number in international format, without spaces or a plus sign. Vite client-side environment variables are public; never put database credentials or secret API keys in them.

### 4. Start the application

Open two terminals from the project root.

**Terminal 1 — Backend**

```bash
cd server
npm run
```

Run the appropriate start or development script listed by npm in the backend package.

**Terminal 2 — Frontend**

```bash
cd client
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). Ensure that the backend is running and the frontend API URL matches its address.

## Production Build

```bash
cd client
npm run build
npm run preview
```

The frontend build is generated in `client/dist/`. The Express backend and MongoDB connection must be configured separately for deployment.

## Application Workflow

```mermaid
flowchart LR
    A[Visitor] --> B[React Portfolio]
    B --> C[Express REST API]
    C --> D[Validation and Controller]
    D --> E[(MongoDB)]
```

## Security and Configuration

- Environment files, dependencies, and build outputs are excluded from version control.
- Keep database credentials and other secrets on the server.
- Configure CORS for the intended frontend origin before deployment.
- Review the resume and profile information before making the repository public.

## Author

**Lucky Damami** — Full Stack Developer

Focused on building practical web applications, strengthening software engineering fundamentals, and contributing to real-world projects.

---

If you find this project useful, consider giving the repository a star.
