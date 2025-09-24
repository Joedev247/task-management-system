# Task Management System

A modern, responsive task management application (TO-DO List) built with HTML, CSS, and JavaScript for the CQP Practical Exam.

## Features

### ✨ Core Functionality
- **Add Tasks**: Create tasks with title, description, priority, and due date
- **Mark Complete**: Toggle task completion status
- **Delete Tasks**: Remove tasks with smooth animations
- **Local Storage**: Persistent data storage in browser

### 🔍 Filtering & Search
- **Search**: Find tasks by title or description
- **Priority Filter**: Filter by High, Medium, or Low priority
- **Status Filter**: Show All, Completed, or Pending tasks
- **Date Filter**: Filter by Due Today, This Week, or Overdue tasks
- **Clear Filters**: Reset all filters with one click

### 🎨 User Interface
- **Modern Design**: Clean, professional interface
- **Roboto Font**: Google Fonts integration
- **Blue Theme**: Main color #3498db as specified
- **Rounded Cards**: Tasks displayed as cards with rounded borders
- **Responsive**: Mobile-friendly responsive design
- **Animations**: Smooth add/delete animations

### 📊 Statistics
- Total tasks counter
- Completed tasks counter  
- Pending tasks counter
- Real-time updates

## Technical Specifications

### Requirements Met ✅
1. **Font Family**: Roboto, sans-serif ✅
2. **Main Color**: Blue (#3498db) ✅
3. **Card Design**: Rounded borders for task cards ✅
4. **Animations**: Add/delete task animations ✅
5. **Priority Filtering**: High/Medium/Low ✅
6. **Due Date Filtering**: Today/Week/Overdue ✅
7. **Status Filtering**: Completed/Not Completed ✅
8. **Task Completion**: Mark as completed functionality ✅
9. **Search Function**: Quick task search ✅

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Styling with Flexbox/Grid, animations, and responsive design
- **JavaScript ES6+**: Modern JavaScript with classes and local storage
- **Google Fonts**: Roboto font family
- **Local Storage**: Client-side data persistence

## File Structure
```
task-management-app/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Setup Instructions

1. **Clone or Download**: Get the project files
2. **Open**: Navigate to the project folder
3. **Launch**: Open `index.html` in any modern web browser
4. **Start Using**: Begin adding and managing your tasks!

## How to Use

### Adding a Task
1. Enter a task title (required)
2. Add description (optional)
3. Select priority level
4. Set due date (optional)
5. Click "Add Task"

### Managing Tasks
- **Complete**: Click "Mark Complete" to toggle status
- **Delete**: Click "🗑️ Delete" to remove task
- **Search**: Type in search box to find specific tasks
- **Filter**: Use dropdown filters to view specific task groups

### Filtering Options
- **Priority**: All, High, Medium, Low
- **Status**: All Tasks, Completed, Pending  
- **Due Date**: All Dates, Due Today, This Week, Overdue
- **Clear Filters**: Reset all filters

## Features Overview

### Task Card Information
Each task card displays:
- Task title and description
- Priority badge (color-coded)
- Creation date
- Due date (highlighted if overdue)
- Completion date (when applicable)
- Action buttons (Complete/Delete)

### Visual Indicators
- **High Priority**: Red badge
- **Medium Priority**: Orange badge  
- **Low Priority**: Green badge
- **Overdue**: Red due date text
- **Completed**: Grayed out with strikethrough

### Animations
- **Add Task**: Fade in and scale animation
- **Delete Task**: Slide out animation
- **Hover Effects**: Card lift and shadow effects
- **Button Interactions**: Smooth transitions

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Data Persistence
Tasks are automatically saved to browser's local storage and persist between sessions.

## GitHub Repository Setup

To push this project to GitHub:

1. Initialize git repository:
```bash
git init
```

2. Add files:
```bash
git add .
```

3. Commit:
```bash
git commit -m "Initial commit: Task Management System for CQP Practical Exam"
```

4. Add remote repository:
```bash
git remote add origin https://github.com/yourusername/task-management-app.git
```

5. Push to GitHub:
```bash
git push -u origin main
```

## Exam Compliance

This project fulfills all CQP Practical Exam requirements:

### UI Requirements ✅
- ✅ Roboto font family
- ✅ Blue (#3498db) main color
- ✅ Rounded border task cards
- ✅ Animation effects for add/delete

### Functional Requirements ✅
- ✅ Priority filtering system
- ✅ Due date filtering system  
- ✅ Status filtering (completed/not completed)
- ✅ Mark task as completed functionality
- ✅ Search functionality for quick task finding
- ✅ Ready for GitHub repository push

## Author
Created for CQP Practical Exam - September 24, 2025

## License
This project is created for educational purposes as part of the CQP Practical Examination.