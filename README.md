# 🚀 TaskFlow – Task Management Dashboard

A modern and responsive task management dashboard built using **React.js** and **Vite**. TaskFlow helps users organize daily tasks, manage priorities, track progress, and stay productive through a clean and user-friendly interface.

---

## 📌 About the Project

**TaskFlow** is a frontend task management application developed to practice React development and build a useful productivity tool. 

The application allows users to create, manage, and track tasks with different priorities, statuses, and due dates. It uses browser `LocalStorage` to keep task data saved even after refreshing the page.

---

## ✨ Features

## 📋 Task Management

- ➕ **Create Tasks** – Add new tasks with titles, descriptions, priorities, statuses, and due dates.
- 🗑️ **Delete Tasks** – Remove tasks that are no longer needed.
- 🔄 **Status Management** – Manage tasks through *Pending*, *In Progress*, and *Completed* statuses.
- 🏷️ **Priority Management** – Organize tasks by *Low*, *Medium*, and *High* priorities.
- 📅 **Due Date Management** – Set deadlines for individual tasks.


## 📊 Dashboard Features

- **Dashboard Statistics** – View task summaries and monitor overall progress.
- **Recently Added Tasks** – Display the five most recently created tasks.
- **Upcoming Tasks** – Display up to five upcoming tasks based on their nearest deadlines.
- **Automatic Task Filtering** – Exclude overdue and completed tasks from the upcoming tasks section.
- **Deadline Sorting** – Arrange upcoming tasks by due date, with the nearest deadline first.


## 📱 User Interface

- **Responsive Design** – Works across desktop, tablet, and mobile screen sizes.
- **Clean Dashboard** – Simple and user-friendly interface.
- **LocalStorage Integration** – Automatically save task data in the browser.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **React.js** | Frontend Development |
| **JavaScript (ES6+)** | Application Logic |
| **HTML5** | Page Structure |
| **CSS3** | Styling and Responsive Design |
| **Vite** | Development Environment and Build Tool |
| **LocalStorage** | Client-Side Data Persistence |
| **Git & GitHub** | Version Control |

---

## 📸 Screenshots

> **Note:** Add your application screenshots inside a folder named `screenshots` in the project root and update the image paths below to match your actual filenames.

### Dashboard
![Dashboard](./Images/dashboard.png)

### Task Management
![Task Management](./Images/task-management.png)

### Recently Added Tasks and Upcomming Tasks
![Recently Added Tasks and Upcomming Tasks](./Images/side_section.png)

### Add New Task
![Add New Task](./Images/new_task.png)

---

## ⚙️ Installation & Setup

Follow these steps to run **TaskFlow** locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor

### Step-by-Step Guide

1. **Clone the Repository**
   ```bash
   git clone https://github.com/deshansatheesha/TaskFlow.git
   ```

2. **Navigate to the Project Directory**
   ```bash
   cd TaskFlow
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (usually `http://localhost:5173`) in your browser.

5. **Build for Production**
   ```bash
   npm run build
   ```
   The optimized production files will be generated inside the `dist` directory.

---

## 💾 Data Storage

TaskFlow currently uses browser `LocalStorage` for data persistence:
- Task information remains available after refreshing the page.
- Data is stored locally in your current browser.
- Data is not automatically synchronized between different devices or browsers.
- Clearing browser site data will remove saved tasks.

---

## 🗂️ Project Structure

```text
TaskFlow/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Forms.jsx
│   │   ├── MainLayout.jsx
│   │   ├── PageHeader.jsx
│   │   ├── SettingPage.jsx
│   │   ├── SideBar.jsx
│   │   ├── StactCard.jsx
│   │   └── TopBar.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🎯 Project Objectives

- Understand React components and component-based architecture.
- Practice React Hooks such as `useState` and `useEffect`.
- Understand props and communication between components.
- Implement task management CRUD operations.
- Work with browser `LocalStorage` for data persistence.
- Practice JavaScript array methods such as `filter()`, `map()`, and `sort()`.
- Develop responsive and user-friendly web applications.
- Practice version control workflows using Git and GitHub.

---

## 🚀 Future Improvements

- [ ] Edit existing tasks.
- [ ] Implement task searching and filtering.
- [ ] Add task sorting functionality (by due date, priority, etc.).
- [ ] Develop a backend REST API.
- [ ] Integrate a relational database such as MySQL or PostgreSQL.
- [ ] Implement user authentication and authorization.
- [ ] Synchronize tasks across multiple devices.

---

## 👨‍💻 Author

**Deshan Satheesha**  
*UI Designer & Web Developer*

- **GitHub:** [@deshansatheesha](https://github.com/deshansatheesha)
- **LinkedIn:** [Deshan Satheesha](https://www.linkedin.com/in/deshan-satheesha/) 

---

## 🌐 Live Demo

🚀 **Try TaskFlow here:** [Live Website](https://deshansatheesha.github.io/TaskFlow/)

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://deshansatheesha.github.io/TaskFlow/)

---

## 📄 License

This project is intended for educational and learning purposes. Feel free to add a `LICENSE` file (such as MIT) to specify the exact permissions for using, modifying, and distributing this project.