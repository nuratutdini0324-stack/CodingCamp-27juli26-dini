# 🚀 Productivity Dashboard

A clean, minimal productivity dashboard built with vanilla HTML, CSS, and JavaScript. Perfect for staying focused and organized throughout your day!

![Productivity Dashboard](https://img.shields.io/badge/Status-Complete-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 📅 Greeting & Time
- **Real-time Clock**: Updates every second
- **Current Date**: Full date display
- **Dynamic Greeting**: Changes based on time of day (Morning/Afternoon/Evening)
- **Personalized**: Save your name for a custom greeting

### ⏱️ Focus Timer (Pomodoro)
- **25-minute default timer** for focused work sessions
- **Start, Stop, Reset** controls
- **Customizable duration** (1-60 minutes)
- **Alert notification** when timer completes
- Settings saved to browser storage

### ✅ To-Do List
- **Add tasks** with Enter key support
- **Edit tasks** inline with save/cancel options
- **Mark as done** with checkbox (visual strikethrough)
- **Delete tasks** with confirmation
- **Duplicate prevention** - won't let you add the same task twice!
- All tasks saved automatically to Local Storage

### 🔗 Quick Links
- **Save favorite websites** for quick access
- **One-click access** - opens in new tab
- **Custom naming** for each link
- **URL validation** ensures proper links
- **Remove links** easily

## 🎨 Bonus Challenges Implemented

### 1. 🌓 Light / Dark Mode
Toggle between light and dark themes with a single click. Your preference is remembered across sessions!

### 2. 👤 Custom Name in Greeting
Personalize your dashboard by adding your name. The greeting will update to include your name with a friendly wave! 👋

### 3. 🚫 Prevent Duplicate Tasks
Smart duplicate detection prevents you from adding the same task twice (case-insensitive). A warning message appears if you try to add a duplicate.

## 🛠️ Technology Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS variables for theming
- **Vanilla JavaScript** - No frameworks, pure JS
- **Local Storage API** - Client-side data persistence

## 📁 Project Structure

```
├── css/
│   └── style.css          # Single CSS file with theme support
├── js/
│   └── script.js          # Single JavaScript file (all features)
├── .kiro/
│   ├── PROJECT_INFO.md    # Comprehensive documentation
│   └── FEATURES.md        # Detailed feature breakdown
├── index.html             # Main HTML file
└── README.md              # This file
```

## 🚀 Getting Started

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/CodingCamp-27juli26-dini.git
   cd CodingCamp-27juli26-dini
   ```

2. **Open in browser**
   - Simply double-click `index.html`, or
   - Use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Then visit: http://localhost:8000
     ```

3. **Start using!**
   - No installation or build process required
   - Everything runs in your browser

### GitHub Pages Deployment

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Complete productivity dashboard"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository **Settings**
   - Navigate to **Pages** section
   - Select branch: `main`
   - Select folder: `/ (root)`
   - Click **Save**

3. **Access your site**
   - URL: `https://YOUR_USERNAME.github.io/CodingCamp-27juli26-dini/`
   - Live in ~1 minute!

## 💡 Usage Tips

### Timer
- Set custom durations for different work/break intervals
- Use the Pomodoro technique: 25 min work, 5 min break
- Timer will alert you when complete

### Tasks
- Press Enter to quickly add tasks
- Edit tasks by clicking the Edit button
- Check off completed tasks to track progress
- Delete tasks you no longer need

### Links
- Add your most-visited websites
- Give them friendly names (e.g., "Email", "Calendar")
- Quick access without typing URLs

### Theme
- Click the moon/sun icon to switch themes
- Dark mode is easier on the eyes at night
- Your choice is saved automatically

## 🌐 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome / Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge

**Requirements:**
- JavaScript enabled
- Local Storage enabled
- ES6+ support

## 📱 Responsive Design

Fully responsive design that works on:
- 💻 Desktop computers
- 📱 Tablets
- 📱 Mobile phones

## 🎯 Requirements Met

✅ **HTML** for structure  
✅ **CSS** for styling  
✅ **Vanilla JavaScript** (no frameworks)  
✅ **Local Storage** for data persistence  
✅ **One CSS file** in css/ folder  
✅ **One JavaScript file** in js/ folder  
✅ **Clean, readable code**  
✅ **All MVP features** implemented  
✅ **3 bonus challenges** completed  

## 📚 Documentation

For detailed technical documentation, see:
- [`.kiro/PROJECT_INFO.md`](.kiro/PROJECT_INFO.md) - Complete project information
- [`.kiro/FEATURES.md`](.kiro/FEATURES.md) - Feature breakdown & implementation details

## 🎓 Learning Outcomes

This project demonstrates:
- DOM manipulation and event handling
- Local Storage API usage
- CSS custom properties (theming)
- Responsive web design
- State management without frameworks
- Input validation and error handling
- Time/date manipulation in JavaScript
- User experience design principles

## 📄 License

This is a student project created for educational purposes as part of CodingCamp curriculum.

## 🙏 Acknowledgments

Built with ❤️ as part of CodingCamp to demonstrate fundamental web development skills.

---

**Project Status:** ✅ Complete  
**Ready for Submission:** ✅ Yes  
**GitHub Pages:** ✅ Ready to deploy

### 🔗 Live Demo
After deployment: `https://YOUR_USERNAME.github.io/CodingCamp-27juli26-dini/`

---

Made with 💻 by CodingCamp Student
