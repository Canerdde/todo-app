# ToDo Application

A modern, feature-rich ToDo (task list) application built with Next.js 14, TypeScript, and Tailwind CSS. This project demonstrates advanced frontend development practices including component architecture, state management, drag & drop functionality, dark mode, and much more.

## 🚀 Features

### Core Features
- ✅ Add tasks with priority levels
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✏️ Edit tasks inline (click to edit)
- 🔍 Real-time task search
- 🎯 Filtering (All, Active, Completed)
- 🗑️ Bulk operations (Clear completed, Clear all)
- 📋 Drag & Drop task reordering

### Advanced Features

#### Task Management
- 🏷️ **Categories**: Create and manage custom categories with color coding
- ⭐ **Priority Levels**: Low, Medium, High priority with visual indicators
- 📅 **Due Dates**: Set and track due dates with overdue warnings
- 🔄 **Sorting**: Sort by date, priority, or name
- 📊 **Statistics**: Real-time stats (Total, Active, Completed, Progress, Overdue)

#### User Experience
- 🌙 **Dark Mode**: Light, Dark, and System theme support with smooth transitions
- 📱 **Responsive Design**: Fully responsive and mobile-friendly
- 🎨 **Modern UI**: Beautiful gradients, animations, and hover effects
- 👁️ **View Modes**: List and Grid view options
- ⌨️ **Keyboard Shortcuts**: Power user shortcuts for faster navigation
- 🔔 **Toast Notifications**: Beautiful toast notifications for user feedback

#### Data Management
- 💾 **LocalStorage**: Persistent data storage (survives page refresh)
- 📤 **Export/Import**: Backup and restore your data in JSON format
- 🔄 **Drag & Drop**: Intuitive task reordering with @dnd-kit

#### Technical Features
- 🔒 **TypeScript**: Full type safety throughout the application
- ⚡ **Performance**: Optimized with React hooks and memoization
- 🎭 **Animations**: Smooth transitions and micro-interactions
- ♿ **Accessibility**: Keyboard navigation and ARIA labels

## 🛠️ Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework with dark mode
- **@dnd-kit** - Modern drag and drop library
- **react-hot-toast** - Toast notification system
- **LocalStorage API** - Client-side data persistence

## 📦 Installation

1. Clone or download the project:
```bash
git clone <repository-url>
cd todo-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
todo-app/
├── app/
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Main page component
│   └── globals.css          # Global styles and animations
├── components/
│   ├── TodoForm.tsx        # Task creation form with advanced options
│   ├── TodoItem.tsx        # Individual task component with inline editing
│   ├── TodoList.tsx        # Task list with drag & drop support
│   ├── TodoFilter.tsx      # Filter component (All/Active/Completed)
│   ├── TodoSearch.tsx      # Search component with keyboard shortcuts
│   ├── StatsCard.tsx       # Statistics display card
│   ├── PrioritySelector.tsx # Priority selection component
│   ├── CategoryManager.tsx  # Category creation and management
│   ├── DatePicker.tsx       # Due date picker
│   ├── ThemeToggle.tsx     # Dark/Light mode toggle
│   ├── ViewModeToggle.tsx  # List/Grid view toggle
│   ├── ImportExport.tsx    # Data import/export functionality
│   ├── KeyboardShortcuts.tsx # Keyboard shortcuts modal
│   └── Toast.tsx           # Toast notification wrapper
├── hooks/
│   ├── useLocalStorage.ts  # LocalStorage management hook
│   └── useTheme.ts         # Theme management hook
├── types/
│   └── todo.ts             # TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 📝 Usage

### Basic Operations

1. **Adding Tasks**: 
   - Type your task in the input field
   - Select priority (Low, Medium, High)
   - Click "Add" or press Enter
   - Use "Show Advanced Options" for category and due date

2. **Completing Tasks**: 
   - Click the checkbox next to the task
   - Completed tasks are automatically filtered

3. **Editing Tasks**: 
   - Click on the task text to edit
   - Press Enter to save or Escape to cancel
   - Click the details icon to edit priority and due date

4. **Deleting Tasks**: 
   - Click the trash icon next to the task
   - Or use bulk delete options

### Advanced Features

5. **Categories**: 
   - Click "Add Category" to create custom categories
   - Select a color for your category
   - Filter tasks by category

6. **Priority & Due Dates**: 
   - Set priority when creating or editing tasks
   - Add due dates to track deadlines
   - Overdue tasks are highlighted in red

7. **Drag & Drop**: 
   - Click and drag tasks to reorder them
   - Your custom order is saved automatically

8. **Search & Filter**: 
   - Use the search box to find tasks (Ctrl/Cmd + K)
   - Filter by status: All, Active, or Completed
   - Filter by category using category buttons

9. **View Modes**: 
   - Toggle between List and Grid view
   - List view: Traditional vertical list
   - Grid view: Card-based layout

10. **Keyboard Shortcuts**: 
    - `Ctrl/Cmd + K`: Focus search
    - `Ctrl/Cmd + N`: Focus new task input
    - `Ctrl/Cmd + /`: Show keyboard shortcuts
    - `Enter`: Save/Add
    - `Escape`: Cancel/Close

11. **Data Management**: 
    - Export your data as JSON for backup
    - Import previously exported data
    - All data is stored in browser LocalStorage

12. **Theme**: 
    - Toggle between Light, Dark, and System theme
    - Theme preference is saved automatically

## 🎨 Screenshots & Features

### Key Highlights
- **Modern Design**: Clean, intuitive interface with beautiful gradients
- **Dark Mode**: Full dark mode support with smooth transitions
- **Responsive**: Works perfectly on desktop, tablet, and mobile
- **Fast**: Optimized performance with React best practices
- **Accessible**: Keyboard navigation and screen reader support

## 🔮 Future Enhancements

Potential features for future versions:
- 📱 PWA support (Progressive Web App)
- 🔔 Browser notifications for due dates
- 👥 Multi-user collaboration
- 📊 Advanced analytics and reports
- 🔗 Task dependencies and subtasks
- 📎 File attachments
- 🌍 Multi-language support
- ☁️ Cloud sync integration

## 🧪 Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## 📄 License

This project is developed for educational and portfolio purposes.

## 👨‍💻 Developer

This project showcases modern frontend development techniques including:
- Component-based architecture
- Custom React hooks
- State management
- TypeScript best practices
- Responsive design
- Accessibility considerations
- Performance optimization

## 🙏 Acknowledgments

Built with modern web technologies to demonstrate proficiency in:
- Next.js and React
- TypeScript
- Tailwind CSS
- Modern UI/UX patterns
- Frontend architecture

---

**Note**: This is a portfolio project designed to showcase technical skills and best practices in modern web development.
