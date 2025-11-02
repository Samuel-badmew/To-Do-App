# Modern To-Do Application

A beautiful, feature-rich To-Do application built with React, featuring a clean design, smooth animations, and powerful functionality.

![To-Do App](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Core Features
- ✅ **Add Tasks** - Create new tasks with a simple text input
- ✅ **Complete Tasks** - Mark tasks as completed with smooth animations
- ✅ **Delete Tasks** - Remove tasks individually
- ✅ **Filter Tasks** - View All, Completed, or Pending tasks
- ✅ **Local Storage** - Tasks persist across browser sessions

### Advanced Features
- 🎨 **Dark/Light Mode** - Toggle between themes with smooth transitions
- 🏷️ **Priority Tags** - Assign High, Medium, or Low priority to tasks
- 🎯 **Color Coding** - Visual distinction with color-coded priorities
- 🔄 **Drag & Drop** - Reorder tasks by dragging them
- 📊 **Task Statistics** - View total, pending, and completed task counts
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop

### Design Highlights
- Modern, minimalist UI with clean lines
- Smooth hover effects and animations
- Beautiful gradient accents
- Clear visual distinction between completed and pending tasks
- Custom checkboxes with smooth animations
- Responsive layout that adapts to all screen sizes

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your system:
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher) or **yarn**

You can check your versions by running:
```bash
node --version
npm --version
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/)

### Installation

1. **Navigate to the project directory**
   ```bash
   cd "c:/Users/hp/OneDrive/Desktop/Project for upwork/To-do app"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   
   Or with yarn:
   ```bash
   yarn start
   ```

4. **Open your browser**
   
   The app will automatically open at [http://localhost:3000](http://localhost:3000)
   
   If it doesn't open automatically, manually navigate to the URL.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

This will create a `build` folder with optimized files ready for deployment.

## 📖 How to Use

### Adding Tasks
1. Type your task in the text input field
2. Select a priority level (Low, Medium, High)
3. Click "Add Task" or press Enter
4. Your task will appear at the top of the list

### Managing Tasks
- **Complete a Task**: Click the checkbox next to the task
- **Delete a Task**: Hover over the task and click the × button
- **Change Priority**: Click on the priority badge to cycle through High → Medium → Low → High
- **Reorder Tasks**: Drag and drop tasks to rearrange them

### Filtering Tasks
Use the filter buttons to view:
- **All**: Show all tasks
- **Pending**: Show only incomplete tasks
- **Completed**: Show only completed tasks

### Theme Toggle
Click the sun/moon icon in the header to switch between light and dark modes.

## 📁 Project Structure

```
To-do app/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── TaskInput.js        # Input form component
│   │   ├── TaskInput.css       # Input form styles
│   │   ├── TaskList.js         # Task list container
│   │   ├── TaskList.css        # List container styles
│   │   ├── TaskItem.js         # Individual task component
│   │   ├── TaskItem.css        # Individual task styles
│   │   ├── FilterButtons.js    # Filter controls
│   │   ├── FilterButtons.css   # Filter button styles
│   │   ├── ThemeToggle.js      # Theme switcher
│   │   └── ThemeToggle.css     # Theme toggle styles
│   ├── App.js                  # Main application component
│   ├── App.css                 # Main app styles
│   ├── index.js                # Application entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🎨 Color Scheme

### Light Mode
- Background: #f5f7fa (light gray-blue)
- Cards: #ffffff (white)
- Text: #1f2937 (dark gray)
- Accent: #3b82f6 (blue)

### Dark Mode
- Background: #0f172a (dark blue)
- Cards: #1e293b (slate)
- Text: #f1f5f9 (light gray)
- Accent: #3b82f6 (blue)

### Priority Colors
- **High**: #ef4444 (red)
- **Medium**: #f59e0b (orange)
- **Low**: #10b981 (green)

## 💾 Local Storage

The app automatically saves your tasks to browser local storage. This means:
- Tasks persist when you refresh the page
- Tasks persist when you close and reopen the browser
- Theme preference is remembered
- Each browser maintains its own separate task list

## 🔧 Technologies Used

- **React 18.2.0** - UI library with hooks
- **CSS3** - Modern styling with animations
- **Local Storage API** - Data persistence
- **HTML5 Drag and Drop API** - Task reordering

## 🌟 Key React Concepts Used

- **Functional Components** - Modern React component structure
- **Hooks**:
  - `useState` - State management
  - `useEffect` - Side effects and lifecycle
- **Props** - Component communication
- **Event Handling** - User interactions
- **Conditional Rendering** - Dynamic UI
- **List Rendering** - Efficient task display

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: ≤ 480px

## 🚀 Performance Features

- Efficient state updates
- Minimal re-renders
- CSS transitions for smooth animations
- Optimized event handlers
- Semantic HTML for better accessibility

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Tips & Tricks

1. **Keyboard Shortcuts**: Press Enter after typing to quickly add a task
2. **Drag to Reorder**: Click and hold the drag handle (⋮⋮) to reorder tasks
3. **Quick Priority Change**: Click priority badges to cycle through levels
4. **Theme Persistence**: Your theme choice is saved and will be remembered
5. **Task Limits**: Each task can be up to 200 characters

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### App won't start
- Make sure all dependencies are installed: `npm install`
- Check that Node.js version is 14.0.0 or higher
- Delete `node_modules` folder and reinstall: `rm -rf node_modules && npm install`

### Tasks not persisting
- Check if browser local storage is enabled
- Try clearing browser cache and reloading
- Check browser console for errors

### Styling issues
- Clear browser cache
- Check if CSS files are loading in browser dev tools
- Try hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)

## 🚀 Deployment to GitHub Pages

This app is deployed and live at:
**🌐 https://samuel-badmew.github.io/To-Do-App/**

### Quick Deploy

```bash
# Install gh-pages (first time only)
npm install --save-dev gh-pages

# Deploy to GitHub Pages
npm run deploy
```

### Automated Deploy Scripts

**Windows PowerShell:**
```powershell
.\deploy.ps1
```

**Git Bash / Linux / Mac:**
```bash
chmod +x deploy.sh
./deploy.sh
```

### Detailed Instructions

For complete deployment guide, troubleshooting, and common mistakes:
- **Quick Start:** See `QUICK-START.md`
- **Full Guide:** See `DEPLOYMENT-GUIDE.md`

## 📞 Support

If you encounter any issues or have questions, please open an issue on the project repository.

---

**Built with ❤️ using React**
