# React Developer Intern Assignment

A single-page React application demonstrating proficiency in state management, form handling, and dynamic UI components.

## 🚀 Quick Start

### Prerequisites
- **Node.js**: Version 18.x or higher
- **npm**: Comes with Node.js

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd react-assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📋 Features

### Task 1: Enhanced Todo App
- Add, delete, and complete tasks
- Priority levels (Low, Medium, High)
- Filter by status (All, Active, Completed)
- LocalStorage persistence
- Clear completed tasks

### Task 2: Form Handling & Validation
- Name, Email, ID, Password fields
- Inline validation with error messages
- Password show/hide toggle
- Form data display after submission
- Clears form on successful submit

### Task 3: Dynamic Progress Bar
- Multiple input fields (0-100)
- Main bar shows average of all inputs
- Individual sub-bars per input
- Color coding (Red < 40%, Yellow 40-70%, Green > 70%)
- Add/remove input controls

### Task 4: Advanced Countdown Timer
- Configurable timer (seconds input)
- Millisecond precision display
- Start, Pause, Resume, Reset controls
- Status indicators (Running, Paused, Completed)
- LocalStorage persistence (survives page refresh)

### Task 5: Live Search with Highlighting
- Real-time search filtering
- Case-insensitive matching
- Bold text highlighting of matches
- Multiple occurrence support
- Match count display
- Debounced input (300ms)

## 🎨 Design

- **Theme**: Premium black/white minimalist design
- **Responsive**: Works on all screen sizes
- **Smooth Animations**: CSS transitions for better UX

## ⚡ Performance Optimizations

- `React.memo` for component memoization
- `useMemo` for expensive calculations
- `useCallback` for stable function references
- Lazy loading with `React.lazy` and `Suspense`
- Debounced search input
- CSS `will-change` for animations

## 🛠️ Tech Stack

- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Storage**: LocalStorage API

## 📁 Project Structure

```
src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.jsx
│   │   ├── TodoItem.jsx
│   │   └── FilterControls.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── index.css
└── main.jsx
```

## 📝 Assumptions

1. **Timer Persistence**: When the page refreshes while the timer is running, the timer calculates elapsed time and resumes from the correct position.

2. **Progress Bar Average**: The main progress bar displays the average of all sub-inputs, not the sum.

3. **Search Data**: Using a predefined list of 26 famous historical names for demonstration.

4. **Theme**: Dark mode by default, automatically switches to light mode based on system preferences.

## ⚠️ Trade-offs

1. **No External State Library**: Used React's built-in hooks instead of Redux/Zustand for simplicity given the scope.

2. **No Backend**: All data persists in localStorage for this demo.

3. **No Testing Library**: Focus was on functionality demonstration rather than test coverage.

---

Built for Vasundharaa Geo Technologies Pvt React Developer Internship
