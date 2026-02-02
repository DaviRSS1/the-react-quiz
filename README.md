# 🧠 The React Quiz

**The React Quiz** is a React application built for **study purposes**, created to practice and deeply understand state management using the `useReducer` hook through a quiz-style project.

The app fetches questions from a local API, manages multiple application states (loading, error, ready, active, finished), and guides the user through a timed quiz experience — all with a clear reducer-driven architecture.

🔗 **Live demo:**  
https://the-react-quiz-chi.vercel.app/

Feel free to explore the code and experiment with it!

---

## 🎯 Purpose of the Project

This project was developed **to practice and reinforce the `useReducer` hook**, focusing on scenarios where state logic becomes more complex and centralized state management is beneficial.

The main goals were to:

- Understand when `useReducer` is preferable over `useState`
- Practice reducer patterns similar to Redux
- Handle multiple UI states in a predictable way
- Improve overall React architecture and readability

It is **not intended as a production app**, but as a learning-focused project.

---

## 🚀 Features

- ❓ Quiz with multiple-choice questions
- ⏳ Countdown timer per quiz session
- 📊 Progress tracking
- ✅ Visual feedback for correct and wrong answers
- 🧠 Final score and quiz summary
- 🔄 Restart quiz functionality
- ⚠️ Loading and error handling states

---

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- useReducer
- Vite
- CSS
- Local API (JSON Server)

---

## 🧠 Concepts Practiced

This project was intentionally used to practice and revisit:

- useReducer for complex state management
- Reducer actions and state transitions
- Centralized application state
- Conditional rendering based on app status
- Side effects with useEffect
- Async data fetching
- Error and loading handling
- Derived state (score, progress, remaining time)
- Component decomposition
- Separation of concerns

---

## ⚠️ Notes

- This project was created **only for learning purposes**
- Questions are fetched from a local API during development
- Styling focuses on clarity and functionality, not visual polish
- The project structure prioritizes learning over scalability

---

## 📌 What I Learned / Reinforced

- When and why to use `useReducer` instead of multiple `useState` calls
- How reducers make state transitions explicit and predictable
- How to model UI states (`loading`, `error`, `ready`, `active`, `finished`)
- How to handle async logic alongside reducers
- How to write more maintainable and readable React code

---

## 👤 Author

Developed by **Davi**  
LinkedIn: https://www.linkedin.com/in/davi-reghim-13b995272/  
GitHub: https://github.com/DaviRSS1
