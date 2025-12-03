/**
 * ShoreSquad - Beach Cleanup Coordination App
 * Modern JavaScript ES6+ with interactive features
 */

class ShoreSquadApp {
    constructor() {
        this.map = null;
        this.userLocation = null;
        this.events = [];
        this.crews = [];
        this.currentWeather = null;
        this.forecast = [];
        this.isOnline = navigator.onLine;

        this.init();
    }

    // Initialize the application
    async init() {
        console.log('🌊 Initializing ShoreSquad App');

        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupApp());
        } else {
            this.setupApp();
        }
    }

    // Setup main application components
    async setupApp() {
        try {
            this.setupEventListeners();
            this.setupNavigation();
            this.loadStoredData();
            await this.getUserLocation();
            this.initializeMap();
            await this.loadWeatherData();
            this.loadCrewData();
            this.animateCounters();
            this.setupOfflineHandling();

            console.log('✅ ShoreSquad App initialized successfully');
        } catch (error) {
            console.error('❌ Error initializing app:', error);
            this.showNotification('Failed to initialize app. Please refresh the page.', 'error');
        }
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Navigation toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
                navToggle.setAttribute('aria-expanded', !isExpanded);
            });
        }

        // Hero action buttons
        const findEventsBtn = document.getElementById('find-events-btn');
        const joinCrewBtn = document.getElementById('join-crew-btn');

        if (findEventsBtn) {
            findEventsBtn.addEventListener('click', () => {
                this.scrollToSection('map-section');
                this.highlightNearbyEvents();
            });
        }

        if (joinCrewBtn) {
            joinCrewBtn.addEventListener('click', () => {
                this.openModal('Join a Crew', this.getJoinCrewModalContent());
            });
        }

        // Map filter controls
        const mapControls = document.querySelectorAll('.control-btn');
        mapControls.forEach(btn => {
            btn.addEventListener('click', (e) => {
                mapControls.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterMapEvents(e.target.dataset.filter);
            });
        });

        // Create crew button
        const createCrewBtn = document.getElementById('create-crew-btn');
        if (createCrewBtn) {
            createCrewBtn.addEventListener('click', () => {
                this.openModal('Create New Crew', this.getCreateCrewModalContent());
            });
        }

        // Modal controls
        const modalOverlay = document.getElementById('modal-overlay');
        const modalClose = document.querySelector('.modal-close');

        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    this.closeModal();
                }
            });
        }

        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.closeModal();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });

        // Online/Offline status
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.showNotification('You\'re back online! 🌐', 'success');
            this.syncOfflineData();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            this.showNotification('You\'re offline. Some features may be limited. 📱', 'warning');
        });
    }

    // Navigation and smooth scrolling
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);

                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            });
        });

        // Update active navigation on scroll
        window.addEventListener('scroll', this.throttle(() => {
            this.updateActiveNavigation();
        }, 100));
    }

    // Get user's current location
    async getUserLocation() {
        if (!navigator.geolocation) {
            console.warn('Geolocation not supported');
            return;
        }

        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000 // 5 minutes
                });
            });

            this.userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            console.log('📍 User location obtained:', this.userLocation);
        } catch (error) {
            console.warn('Could not get user location:', error.message);
            // Default to a sample location (San Francisco)
            this.userLocation = { lat: 37.7749, lng: -122.4194 };
        }
    }

    // Initialize Leaflet map
    initializeMap() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer || !this.userLocation) return;

        // Initialize map
        this.map = L.map('map').setView([this.userLocation.lat, this.userLocation.lng], 11);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);

        // Add user location marker
        const userIcon = L.divIcon({
            html: '📍',
            iconSize: [30, 30],
            className: 'user-location-marker'
        });

        L.marker([this.userLocation.lat, this.userLocation.lng], { icon: userIcon })
            .addTo(this.map)
            .bindPopup('You are here! 👋');

        // Load and display events
        this.loadMapEvents();

        console.log('🗺️ Map initialized');
    }

    // Load sample beach cleanup events
    loadMapEvents() {
        // Sample events data
        this.events = [
            {
                id: 1,
                name: 'Ocean Beach Cleanup',
                date: '2025-12-07',
                time: '09:00',
                lat: 37.7594,
                lng: -122.5107,
                status: 'active',
                participants: 15,
                description: 'Join us for a morning cleanup at Ocean Beach!'
            },
            {
                id: 2,
                name: 'Baker Beach Earth Warriors',
                date: '2025-12-08',
                time: '10:30',
                lat: 37.7934,
                lng: -122.4836,
                status: 'upcoming',
                participants: 8,
                description: 'Weekend warrior session at Baker Beach.'
            },
            {
                id: 3,
                name: 'Crissy Field Eco Squad',
                date: '2025-12-05',
                time: '14:00',
                lat: 37.8024,
                lng: -122.4662,
                status: 'completed',
                participants: 22,
                description: 'Successfully cleaned 3 miles of shoreline!'
            }
        ];

        // Add event markers to map
        this.events.forEach(event => {
            const icon = this.getEventIcon(event.status);
            const marker = L.marker([event.lat, event.lng], { icon })
                .addTo(this.map)
                .bindPopup(this.getEventPopupContent(event));

            // Store event data in marker
            marker.eventData = event;
        });
    }

    // Get icon for event based on status
    getEventIcon(status) {
        const icons = {
            'active': '🔴',
            'upcoming': '🟡',
            'completed': '🔵'
        };

        return L.divIcon({
            html: icons[status] || '⚪',
            iconSize: [25, 25],
            className: `event-marker event-${status}`
        });
    }

    // Generate popup content for events
    getEventPopupContent(event) {
        const statusEmoji = {
            'active': '🟢 Active',
            'upcoming': '🟡 Upcoming',
            'completed': '🔵 Completed'
        };

        return `
            <div class="event-popup">
                <h4>${event.name}</h4>
                <p><strong>📅 ${this.formatDate(event.date)} at ${event.time}</strong></p>
                <p><strong>Status:</strong> ${statusEmoji[event.status]}</p>
                <p><strong>Participants:</strong> ${event.participants} 👥</p>
                <p>${event.description}</p>
                ${event.status !== 'completed' ? '<button class="join-event-btn" onclick="app.joinEvent(' + event.id + ')">Join Event 🙋‍♀️</button>' : ''}
            </div>
        `;
    }

    // Load weather data
    async loadWeatherData() {
        if (!this.userLocation || !this.isOnline) {
            this.displayOfflineWeather();
            return;
        }

        try {
            // Simulate weather API call (replace with real API)
            const weatherData = await this.fetchWeatherData();
            this.currentWeather = weatherData.current;
            this.forecast = weatherData.forecast;

            this.displayCurrentWeather();
            this.displayForecast();

            // Store in localStorage for offline use
            localStorage.setItem('shoresquad_weather', JSON.stringify({
                current: this.currentWeather,
                forecast: this.forecast,
                timestamp: Date.now()
            }));

        } catch (error) {
            console.error('Error loading weather data:', error);
            this.displayWeatherError();
        }
    }

    // Simulate weather API (replace with real service)
    async fetchWeatherData() {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        return {
            current: {
                temperature: 72,
                condition: 'Partly Cloudy',
                humidity: 65,
                windSpeed: 12,
                icon: '⛅'
            },
            forecast: [
                { day: 'Today', high: 75, low: 68, condition: 'Sunny', icon: '☀️' },
                { day: 'Tomorrow', high: 73, low: 65, condition: 'Cloudy', icon: '☁️' },
                { day: 'Wed', high: 70, low: 62, condition: 'Light Rain', icon: '🌦️' },
                { day: 'Thu', high: 74, low: 67, condition: 'Sunny', icon: '☀️' },
                { day: 'Fri', high: 76, low: 69, condition: 'Partly Cloudy', icon: '⛅' }
            ]
        };
    }

    // Display current weather
    displayCurrentWeather() {
        const weatherDisplay = document.getElementById('current-weather');
        if (!weatherDisplay || !this.currentWeather) return;

        weatherDisplay.innerHTML = `
            <div class="current-weather-content">
                <div class="weather-main">
                    <span class="weather-icon">${this.currentWeather.icon}</span>
                    <div class="weather-temp">${this.currentWeather.temperature}°F</div>
                </div>
                <div class="weather-details">
                    <div class="weather-condition">${this.currentWeather.condition}</div>
                    <div class="weather-stats">
                        <div>💧 ${this.currentWeather.humidity}%</div>
                        <div>💨 ${this.currentWeather.windSpeed} mph</div>
                    </div>
                </div>
            </div>
        `;
    }

    // Display weather forecast
    displayForecast() {
        const forecastList = document.getElementById('weather-forecast');
        if (!forecastList || !this.forecast) return;

        forecastList.innerHTML = this.forecast.map(day => `
            <div class="forecast-item">
                <div class="forecast-day">
                    <span class="day-name">${day.day}</span>
                    <span class="day-icon">${day.icon}</span>
                </div>
                <div class="forecast-temps">
                    <span class="temp-high">${day.high}°</span>
                    <span class="temp-low">${day.low}°</span>
                </div>
                <div class="forecast-condition">${day.condition}</div>
            </div>
        `).join('');
    }

    // Load crew data
    loadCrewData() {
        // Sample crews data
        this.crews = [
            {
                id: 1,
                name: 'Bay Area Beach Warriors',
                members: 24,
                cleanups: 15,
                avatar: '🌊',
                role: 'member'
            },
            {
                id: 2,
                name: 'Sunset District Squad',
                members: 12,
                cleanups: 8,
                avatar: '🌅',
                role: 'leader'
            }
        ];

        this.displayCrews();
        this.displayActivity();
    }

    // Display user's crews
    displayCrews() {
        const crewList = document.getElementById('crew-list');
        if (!crewList) return;

        if (this.crews.length === 0) {
            crewList.innerHTML = `
                <div class="empty-state">
                    <p>You haven't joined any crews yet! 🏖️</p>
                    <p>Connect with eco-warriors in your area.</p>
                </div>
            `;
            return;
        }

        crewList.innerHTML = this.crews.map(crew => `
            <div class="crew-item" onclick="app.viewCrew(${crew.id})">
                <div class="crew-avatar">${crew.avatar}</div>
                <div class="crew-info">
                    <h4>${crew.name}</h4>
                    <p>${crew.members} members • ${crew.cleanups} cleanups</p>
                    <span class="crew-role ${crew.role}">${crew.role}</span>
                </div>
                <div class="crew-arrow">▶</div>
            </div>
        `).join('');
    }

    // Display activity feed
    displayActivity() {
        const activityFeed = document.getElementById('activity-feed');
        if (!activityFeed) return;

        const activities = [
            {
                type: 'cleanup',
                crew: 'Bay Area Beach Warriors',
                action: 'completed Ocean Beach cleanup',
                time: '2 hours ago',
                icon: '✅'
            },
            {
                type: 'join',
                user: 'Alex Chen',
                action: 'joined Sunset District Squad',
                time: '5 hours ago',
                icon: '👋'
            },
            {
                type: 'event',
                crew: 'Sunset District Squad',
                action: 'scheduled new cleanup for this weekend',
                time: '1 day ago',
                icon: '📅'
            }
        ];

        activityFeed.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <span class="activity-icon">${activity.icon}</span>
                <div class="activity-content">
                    <p><strong>${activity.crew || activity.user}</strong> ${activity.action}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    }

    // Utility Functions

    // Animate counter numbers on page load
    animateCounters() {
        const counters = [
            { id: 'beaches-cleaned', target: 247 },
            { id: 'active-crews', target: 89 },
            { id: 'trash-collected', target: 12.5, suffix: 'k' }
        ];

        counters.forEach(counter => {
            const element = document.getElementById(counter.id);
            if (!element) return;

            this.animateValue(element, 0, counter.target, 2000, counter.suffix);
        });
    }

    // Animate number counting up
    animateValue(element, start, end, duration, suffix = '') {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current * 10) / 10 + suffix;
        }, 16);
    }

    // Scroll to section with smooth behavior
    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = section.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Update active navigation based on scroll position
    updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
        const navHeight = document.querySelector('.navbar').offsetHeight;

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Modal functions
    openModal(title, content) {
        const modal = document.getElementById('modal-overlay');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');

        if (modal && modalTitle && modalBody) {
            modalTitle.textContent = title;
            modalBody.innerHTML = content;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');

            // Focus management
            const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) {
                firstFocusable.focus();
            }
        }
    }

    closeModal() {
        const modal = document.getElementById('modal-overlay');
        if (modal) {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
        }
    }

    // Modal content generators
    getJoinCrewModalContent() {
        return `
            <div class="modal-content">
                <p>Connect with local environmental groups and start making a difference!</p>
                <div class="crew-search">
                    <input type="text" placeholder="Search crews near you..." class="search-input">
                    <button class="search-btn">🔍 Search</button>
                </div>
                <div class="sample-crews">
                    <div class="sample-crew">
                        <span class="crew-avatar">🌊</span>
                        <div>
                            <h4>Coastal Cleanup Crew</h4>
                            <p>45 members • Weekly cleanups</p>
                        </div>
                        <button class="join-btn">Join</button>
                    </div>
                    <div class="sample-crew">
                        <span class="crew-avatar">🏖️</span>
                        <div>
                            <h4>Beach Guardians</h4>
                            <p>28 members • Monthly events</p>
                        </div>
                        <button class="join-btn">Join</button>
                    </div>
                </div>
            </div>
        `;
    }

    getCreateCrewModalContent() {
        return `
            <div class="modal-content">
                <form class="create-crew-form">
                    <div class="form-group">
                        <label for="crew-name">Crew Name</label>
                        <input type="text" id="crew-name" placeholder="e.g., Ocean Beach Squad" required>
                    </div>
                    <div class="form-group">
                        <label for="crew-description">Description</label>
                        <textarea id="crew-description" placeholder="Tell others about your crew's mission..."></textarea>
                    </div>
                    <div class="form-group">
                        <label for="crew-location">Primary Location</label>
                        <input type="text" id="crew-location" placeholder="e.g., San Francisco Bay Area">
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" class="btn-primary">Create Crew 🌊</button>
                    </div>
                </form>
            </div>
        `;
    }

    // Event interaction functions
    joinEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (event) {
            event.participants++;
            this.showNotification(`Successfully joined ${event.name}! 🎉`, 'success');

            // Update the popup content
            this.map.eachLayer(layer => {
                if (layer.eventData && layer.eventData.id === eventId) {
                    layer.setPopupContent(this.getEventPopupContent(event));
                }
            });
        }
    }

    viewCrew(crewId) {
        const crew = this.crews.find(c => c.id === crewId);
        if (crew) {
            this.openModal(`${crew.name}`, this.getCrewDetailsContent(crew));
        }
    }

    getCrewDetailsContent(crew) {
        return `
            <div class="crew-details">
                <div class="crew-header">
                    <span class="crew-avatar large">${crew.avatar}</span>
                    <div>
                        <h3>${crew.name}</h3>
                        <p>${crew.members} members • ${crew.cleanups} cleanups completed</p>
                    </div>
                </div>
                <div class="crew-stats">
                    <div class="stat">
                        <span class="stat-number">1,250</span>
                        <span class="stat-label">lbs of trash removed</span>
                    </div>
                    <div class="stat">
                        <span class="stat-number">8.5</span>
                        <span class="stat-label">miles of coastline cleaned</span>
                    </div>
                </div>
                <div class="crew-actions">
                    <button class="btn-primary">View Schedule</button>
                    <button class="btn-secondary">Message Crew</button>
                </div>
            </div>
        `;
    }

    // Map filtering
    filterMapEvents(filter) {
        if (!this.map) return;

        this.map.eachLayer(layer => {
            if (layer.eventData) {
                const event = layer.eventData;
                let show = true;

                switch (filter) {
                    case 'today':
                        show = event.date === this.formatDate(new Date());
                        break;
                    case 'weekend':
                        const eventDate = new Date(event.date);
                        show = eventDate.getDay() === 0 || eventDate.getDay() === 6;
                        break;
                    case 'my-crews':
                        show = event.crewId && this.crews.some(c => c.id === event.crewId);
                        break;
                    default:
                        show = true;
                }

                if (show) {
                    layer.setOpacity(1);
                } else {
                    layer.setOpacity(0.3);
                }
            }
        });
    }

    highlightNearbyEvents() {
        if (!this.map || !this.userLocation) return;

        // Highlight events within 10km
        this.map.eachLayer(layer => {
            if (layer.eventData) {
                const distance = this.calculateDistance(
                    this.userLocation.lat, this.userLocation.lng,
                    layer.eventData.lat, layer.eventData.lng
                );

                if (distance <= 10) {
                    layer.setOpacity(1);
                    layer.openPopup();
                } else {
                    layer.setOpacity(0.5);
                }
            }
        });
    }

    // Offline functionality
    setupOfflineHandling() {
        // Register service worker for caching
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .catch(err => console.log('SW registration failed'));
        }
    }

    loadStoredData() {
        // Load cached weather data if offline
        const storedWeather = localStorage.getItem('shoresquad_weather');
        if (storedWeather && !this.isOnline) {
            try {
                const weatherData = JSON.parse(storedWeather);
                const age = Date.now() - weatherData.timestamp;

                // Use cached data if less than 1 hour old
                if (age < 3600000) {
                    this.currentWeather = weatherData.current;
                    this.forecast = weatherData.forecast;
                    this.displayCurrentWeather();
                    this.displayForecast();
                }
            } catch (error) {
                console.error('Error loading stored weather data:', error);
            }
        }
    }

    displayOfflineWeather() {
        const weatherDisplay = document.getElementById('current-weather');
        if (weatherDisplay) {
            weatherDisplay.innerHTML = `
                <div class="offline-message">
                    <p>📱 Offline Mode</p>
                    <p>Weather data unavailable</p>
                </div>
            `;
        }
    }

    displayWeatherError() {
        const weatherDisplay = document.getElementById('current-weather');
        if (weatherDisplay) {
            weatherDisplay.innerHTML = `
                <div class="error-message">
                    <p>⚠️ Weather Error</p>
                    <p>Unable to load weather data</p>
                </div>
            `;
        }
    }

    syncOfflineData() {
        // Sync any offline data when connection is restored
        console.log('🔄 Syncing offline data...');
        this.loadWeatherData();
    }

    // Utility functions
    formatDate(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        return date.toISOString().split('T')[0];
    }

    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371; // Earth's radius in km
        const dLat = this.deg2rad(lat2 - lat1);
        const dLng = this.deg2rad(lng2 - lng1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    deg2rad(deg) {
        return deg * (Math.PI / 180);
    }

    throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            padding: 16px 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : type === 'warning' ? '#ff9800' : '#2196F3'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            z-index: 2000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 5000);
    }
}

// Initialize app when DOM is ready
const app = new ShoreSquadApp();

// Global functions for event handlers
window.app = app;