
# 📘 CipherSQLStudio – Frontend (CipherSchools Assignment)

This is the frontend for **CipherSQLStudio**, a browser-based SQL learning platform where users can practice SQL queries against pre-configured assignments and view results in real time.

## 🔗 **Backend Repository:**  
https://github.com/devSaurabh-8/cipher-sqlstudio-backend

The frontend focuses on:
- Displaying SQL assignment questions
- Allowing users to write and execute SQL queries
- Showing query results in a formatted table
- Providing a clean, mobile-first user experience

---

## 📸 UI Preview
### SQL Assignment Attempt Interface

![Frontend SQL Assignment UI](./screenshots/frontend-sql-assignment-ui.png)

The screenshot above demonstrates:
- SQL editor for writing queries
- “Run Query” action
- Real-time result rendering in a table
- Clean and readable UI layout

---

## 🛠 Tech Stack
- React.js
- Vite
- Vanilla SCSS
- Fetch API (for backend communication)

---

## 📂 Folder Structure
```text
frontend/
├── src/
│   ├── pages/
│   │   ├── AssignmentList.jsx
│   │   └── AssignmentAttempt.jsx
│   ├── components/
│   │   ├── QuestionPanel.jsx
│   │   ├── SampleData.jsx
│   │   ├── SQLEditor.jsx
│   │   ├── ResultTable.jsx
│   │   └── ErrorBox.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   └── main.scss
│   ├── App.jsx
│   └── main.jsx
├── screenshots/
│   └── frontend-sql-assignment-ui.png
├── .env.example
├── package.json
└── README.md

```

## ⚙️ Environment Variables

Create a .env file in the frontend root (do NOT commit it).
```env
VITE_API_BASE_URL=http://localhost:5000
```
---

## ▶️ Running the Frontend Locally 
```bash
cd frontend
npm install
npm run dev
```

The application will run at:

http://localhost:5173

--- 

## 🔄 Data Flow (High Level)

User selects an assignment

User writes a SQL query in the editor

On clicking Run Query, the frontend sends the query to the backend API

Backend executes the query against PostgreSQL

Query results or errors are returned

Frontend displays results in a formatted table

---

## 📱 Responsive Design

Mobile-first design approach

SCSS used with variables, mixins, and partials

Layout adapts across common breakpoints (mobile, tablet, desktop)

---

## 🤖 LLM Hint Feature (Planned)

The assignment includes an optional LLM-based hint feature.

Due to time constraints, this feature is not implemented in the current version.
The frontend structure is designed to support easy integration of an LLM-based
hint system in future iterations.

---

## 🚀 Deployment Notes

Frontend can be deployed on Vercel

Environment variables must be configured in the Vercel dashboard

Backend API URL should be updated accordingly

## 📌 Status

✔ SQL assignment UI implemented
✔ Query execution integrated with backend
✔ Results rendered in table format
✔ SCSS-based responsive layout
✔ Ready for deployment and further extensions
