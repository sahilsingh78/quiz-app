# 📝 Quiz App

A simple, responsive quiz application built with **React** and **Tailwind CSS**.  
Users can take a multiple-choice quiz, track their progress, and view their final score.

---

## 🚀 Features
- 🎯 Multiple-choice quiz questions
- 📊 Progress bar to track current question
- ⏱️ Timer for each question (auto moves to next when time runs out)
- 💾 Local storage support (resume quiz on refresh)
- 📈 Results page with score summary and correct/incorrect answers
- 🎨 Clean UI with TailwindCSS styling
- ⚡ Built with **Vite** for fast development

---

## 📂 Project Structure
```
src/
 ├── components/
 │   ├── ProgressBar.jsx
 │   ├── QuestionCard.jsx
 │   └── Timer.jsx
 ├── data/
 │   └── questions.json        # fallback local quiz questions
 ├── pages/
 │   ├── Home.jsx
 │   ├── Quiz.jsx
 │   └── Results.jsx
 ├── App.jsx
 └── main.jsx
```

---

## 🛠️ Tech Stack
- [React](https://reactjs.org/) – Frontend framework
- [React Router](https://reactrouter.com/) – Routing
- [TailwindCSS](https://tailwindcss.com/) – Styling
- [Vite](https://vitejs.dev/) – Fast build tool

---

## ⚙️ Installation & Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/sahilsingh78/quiz-app.git
   cd quiz-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. Open in your browser at:
   ```
   http://localhost:5173
   ```

---

## 📸 Screenshots

### Home Page
Start your quiz journey.

### Quiz Page
Answer questions with progress bar and timer.

### Results Page
Check your score with detailed feedback.

---

## 📌 Future Improvements
- Add difficulty levels (easy, medium, hard)
- Allow category selection
- Add leaderboard system
- Fetch dynamic questions from [Open Trivia DB](https://opentdb.com/)

---

## 📜 License
This project is licensed under the **MIT License** – feel free to use, modify, and distribute it.

---

👨‍💻 Developed by **Sahil Singh**  
📧 Email: singhsahil.040578@gmail.com  
🌐 GitHub: [sahilsingh78](https://github.com/sahilsingh78)
