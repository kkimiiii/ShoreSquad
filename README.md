# 🌊 ShoreSquad

<div align="center">
  <img src="assets/images/logo.svg" alt="ShoreSquad Logo" width="200" height="200">
  
  <p><strong>Rally your crew, track weather, and hit the next beach cleanup with our dope map app!</strong></p>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
  [![Made with Love](https://img.shields.io/badge/Made%20with-💚-green.svg)](https://github.com/shoresquad/shoresquad)
</div>

## ✨ Why ShoreSquad Matters

**ShoreSquad creates value by mobilizing young people to clean beaches**, using weather and maps for easy planning and social features to make eco-action fun and connected. Every year, millions of tons of plastic waste end up in our oceans - we're here to change that, one beach cleanup at a time!

### 🎯 Our Mission
- **Empower Youth**: Make environmental action accessible and engaging for young people
- **Build Community**: Connect like-minded eco-warriors through shared action
- **Data-Driven Impact**: Use weather tracking and location services for optimal cleanup planning
- **Gamified Experience**: Turn environmental protection into an engaging, rewarding experience

## 🚀 Features

### 🗺️ Interactive Mapping
- **Real-time event discovery** with Leaflet.js integration
- **Geolocation services** to find cleanups near you
- **Event filtering** by date, crew, and status
- **Custom markers** for different event types

### 🌤️ Weather Integration
- **Current conditions** display with temperature, humidity, and wind
- **5-day forecast** to plan ahead
- **Offline weather caching** for when you're at the beach
- **Cleanup-friendly weather alerts**

### 👥 Social Crew Management
- **Create and join crews** with your friends
- **Activity feeds** to track your crew's impact
- **Leaderboards** and achievement system
- **Event coordination** and messaging

### 📱 Progressive Web App
- **Offline functionality** for core features
- **Push notifications** for event reminders
- **Add to home screen** for app-like experience
- **Background sync** for seamless data updates

### ♿ Accessibility First
- **WCAG 2.1 AA compliant** design
- **Keyboard navigation** support
- **Screen reader friendly** with proper ARIA labels
- **High contrast mode** support
- **Reduced motion** preferences honored

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#006B96` (Ocean depths)
- **Primary Blue Light**: `#1E88E5` (Clear sky)
- **Secondary Sand**: `#FFD54F` (Beach sand)
- **Secondary Amber**: `#FFC107` (Sunset glow)
- **Accent Coral**: `#FF6B6B` (Living coral)
- **Neutral Sea Foam**: `#E0F2F1` (Sea foam)
- **Neutral Teal**: `#004D40` (Deep ocean)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300 (Light), 400 (Regular), 600 (Semibold), 700 (Bold)
- **Responsive sizing** with clamp() for fluid typography

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup with accessibility in mind
- **CSS3**: Modern features including CSS Grid, Flexbox, and Custom Properties
- **JavaScript ES6+**: Modern syntax with classes, async/await, and modules
- **Leaflet.js**: Interactive maps and geolocation
- **Service Workers**: PWA functionality and offline support

### Development Tools
- **Live Server**: Development server with hot reload
- **VS Code**: Optimized workspace configuration
- **Git**: Version control with comprehensive .gitignore

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shoresquad/shoresquad.git
   cd ShoreSquad
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   # or
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Alternative Setup (No Node.js required)

Simply open `index.html` in your browser, or use any static file server:

```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000

# PHP
php -S localhost:3000
```

## 📁 Project Structure

```
ShoreSquad/
├── 📄 index.html              # Main HTML file
├── 📁 css/
│   └── 📄 styles.css          # Main stylesheet
├── 📁 js/
│   └── 📄 app.js             # Main application logic
├── 📁 assets/
│   └── 📁 images/            # Images and icons
├── 📄 manifest.json          # PWA manifest
├── 📄 sw.js                  # Service worker
├── 📄 package.json           # Project configuration
├── 📄 .gitignore            # Git ignore rules
├── 📄 README.md             # This file
└── 📁 .vscode/              # VS Code configuration
    ├── 📄 settings.json     # Editor settings
    ├── 📄 launch.json       # Debug configuration
    └── 📄 extensions.json   # Recommended extensions
```

## 🎮 Usage Guide

### Finding Beach Cleanup Events
1. **Allow location access** when prompted
2. **Browse the interactive map** to see nearby events
3. **Filter events** using the control buttons (All, Today, Weekend, My Crews)
4. **Click on markers** to see event details
5. **Join events** directly from the popup

### Managing Your Crews
1. **Navigate to "Your Eco Squad" section**
2. **Join existing crews** or **create new ones**
3. **Track your crew's activity** in the feed
4. **View detailed crew statistics** and achievements

### Weather Planning
1. **Check current conditions** before heading out
2. **Review the 5-day forecast** for optimal planning
3. **Get weather-based recommendations** for cleanup activities

## 🔧 Development

### Available Scripts

- `npm start` - Start development server on port 3000
- `npm run dev` - Start development server with file watching
- `npm run build` - Build production version
- `npm run test` - Run tests
- `npm run lint` - Lint code for issues
- `npm run deploy` - Deploy to production

### Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ❌ Internet Explorer (not supported)

### PWA Features

- 📱 **Installable**: Add to home screen on mobile devices
- 🔄 **Offline Support**: Core functionality works without internet
- 🔔 **Push Notifications**: Event reminders and updates
- ⚡ **Background Sync**: Data syncs when connection is restored

## 🤝 Contributing

We welcome contributions from everyone! Here's how you can help:

### Ways to Contribute
- 🐛 **Report bugs** via GitHub issues
- 💡 **Suggest features** that would benefit users
- 📝 **Improve documentation** and help others get started
- 🎨 **Design improvements** for better user experience
- 💻 **Code contributions** for new features or fixes

### Development Process

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes** with clear, descriptive commits
4. **Test your changes** thoroughly
5. **Submit a pull request** with detailed description

### Code Style

- Use **2 spaces** for indentation
- Follow **semantic HTML** principles
- Write **accessible CSS** with proper contrast ratios
- Use **modern JavaScript** with ES6+ features
- Include **comments** for complex functionality
- Test on **multiple devices** and browsers

## 🐛 Known Issues

- Weather API integration is currently simulated (replace with real service)
- Map events are sample data (integrate with backend)
- Push notifications require HTTPS in production
- Some features require geolocation permissions

## 🛣️ Roadmap

### Phase 1: Foundation ✅
- [x] Basic UI/UX design
- [x] Interactive map integration
- [x] Weather display
- [x] PWA setup
- [x] Accessibility implementation

### Phase 2: Social Features 🚧
- [ ] User authentication
- [ ] Real crew management
- [ ] Event creation and management
- [ ] Push notification system
- [ ] Offline data synchronization

### Phase 3: Advanced Features 📅
- [ ] Gamification system (badges, points, leaderboards)
- [ ] Photo sharing and event documentation
- [ ] Impact tracking and analytics
- [ ] Integration with environmental organizations
- [ ] Multi-language support

### Phase 4: Platform Expansion 🔮
- [ ] Native mobile apps (iOS/Android)
- [ ] Desktop application
- [ ] API for third-party integrations
- [ ] Corporate partnership features

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Environmental Organizations**: For inspiring our mission
- **Open Source Community**: For amazing tools and libraries
- **Young Environmental Activists**: For showing us what's possible
- **Beta Testers**: For helping us improve the experience

## 📞 Contact

- **Website**: [https://shoresquad.app](https://shoresquad.app)
- **Email**: hello@shoresquad.app
- **Twitter**: [@ShoreSquad](https://twitter.com/shoresquad)
- **Instagram**: [@ShoreSquad](https://instagram.com/shoresquad)

---

<div align="center">
  <p><strong>Made with 💚 for our planet</strong></p>
  <p>Every beach cleanup makes a difference. Start yours today!</p>
</div>