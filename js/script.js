/* Portfolio Scripts – Mahdi */

document.addEventListener('DOMContentLoaded', () => {

    // 1. THEME TOGGLE
    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;

    const setTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    };

    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        setTheme(current === 'light' ? 'dark' : 'light');
    });

    // 2. TIME-OF-DAY GREETING
    const greetingEl = document.getElementById('greeting');

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 5) return 'Working late? 🌙';
        if (hour < 12) return 'Good morning ☀️';
        if (hour < 17) return 'Good afternoon 🌤️';
        if (hour < 21) return 'Good evening 🌇';
        return 'Good night 🌙';
    };

    if (greetingEl) greetingEl.textContent = getGreeting();

    // 3. MOBILE MENU
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // 4. ACTIVE NAV ON SCROLL
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link[data-nav]');

    const highlightActiveLink = () => {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.dataset.nav === id);
                });
            }
        });
    };

    window.addEventListener('scroll', highlightActiveLink, { passive: true });
    highlightActiveLink();

    // 5. SCROLL-REVEAL ANIMATIONS
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 6. FORM VALIDATION
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const formSuccess = document.getElementById('form-success');

    const validateField = (input, errorEl, fieldName) => {
        const value = input.value.trim();

        if (!value) {
            errorEl.textContent = `${fieldName} is required.`;
            input.classList.add('error');
            return false;
        }

        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorEl.textContent = 'Please enter a valid email address.';
                input.classList.add('error');
                return false;
            }
        }

        errorEl.textContent = '';
        input.classList.remove('error');
        return true;
    };

    nameInput.addEventListener('blur', () => validateField(nameInput, nameError, 'Name'));
    emailInput.addEventListener('blur', () => validateField(emailInput, emailError, 'Email'));
    messageInput.addEventListener('blur', () => validateField(messageInput, messageError, 'Message'));

    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('focus', () => input.classList.remove('error'));
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateField(nameInput, nameError, 'Name');
        const isEmailValid = validateField(emailInput, emailError, 'Email');
        const isMessageValid = validateField(messageInput, messageError, 'Message');

        if (isNameValid && isEmailValid && isMessageValid) {
            formSuccess.style.display = 'flex';
            contactForm.reset();
            setTimeout(() => formSuccess.style.display = 'none', 5000);
        }
    });

    // 7. FLOATING PARTICLES
    const particlesContainer = document.getElementById('particles');

    const createParticles = () => {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            const size = Math.random() * 6 + 3;
            const left = Math.random() * 100;
            const duration = Math.random() * 15 + 10;
            const delay = Math.random() * 10;
            particle.style.cssText = `width:${size}px;height:${size}px;left:${left}%;animation-duration:${duration}s;animation-delay:${delay}s`;
            particlesContainer.appendChild(particle);
        }
    };

    if (particlesContainer) createParticles();

    // 8. HEADER SCROLL SHADOW
    const header = document.getElementById('header');

    const handleHeaderScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // 9. PREVENT DISABLED LINKS FROM NAVIGATING
    document.querySelectorAll('.disabled-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            return false;
        });
    });

    // 10. PROJECT SEARCH & FILTER
    // Get the search input box and buttons from the HTML
    const searchInput = document.getElementById('project-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // Make sure the elements exist on the page before running the code
    if (searchInput && filterBtns.length > 0 && projectCards.length > 0) {
        
        // This function decides which project cards should be hidden or shown
        const filterProjects = () => {
            const searchTerm = searchInput.value.toLowerCase().trim(); // Get the typed text
            const activeFilterBtn = document.querySelector('.filter-btn.active'); // Find the clicked button
            const activeCategory = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all'; // Get its category (like 'python')

            // Loop through every single project card
            projectCards.forEach(card => {
                const titleElement = card.querySelector('.project-card__title');
                const title = titleElement ? titleElement.textContent.toLowerCase() : ''; // Get the project's title
                const categories = card.dataset.category ? card.dataset.category.split(' ') : []; // Get the project's hidden tags

                // Check if the card matches our search text and our active button tag
                const matchesSearch = title.includes(searchTerm);
                const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);

                // If it matches both, show the card. Otherwise, hide it.
                if (matchesSearch && matchesCategory) {
                    card.classList.remove('project-hidden'); // Show card
                    if (!card.classList.contains('visible')) {
                        card.classList.add('visible'); // Trigger animation if needed
                    }
                } else {
                    card.classList.add('project-hidden'); // Hide card
                }
            });
        };

        // Run our function every time the user types a letter
        searchInput.addEventListener('input', filterProjects);

        // Run our function every time the user clicks a filter button
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active')); // Reset all buttons
                btn.classList.add('active'); // Highlight the clicked button
                filterProjects(); // Update the projects on screen
            });
        });
    }

    // 11. WEATHER WIDGET — Open-Meteo API (free, no key needed)
    // KFUPM is in Dhahran, Eastern Province, KSA
    // Coordinates: latitude 26.3075, longitude 50.1547
    // API docs: https://open-meteo.com/en/docs

    const KFUPM_LAT  = 26.3075;
    const KFUPM_LON  = 50.1547;

    // Build the API URL requesting the exact fields we need
    const WEATHER_URL =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${KFUPM_LAT}&longitude=${KFUPM_LON}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,` +
        `wind_speed_10m,weather_code,uv_index` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
        `&timezone=Asia%2FRiyadh` +            // Use local KSA timezone
        `&forecast_days=2`;                     // Today + tomorrow

    // Map Open-Meteo WMO weather codes to emoji icons and plain-English descriptions
    // Reference: https://open-meteo.com/en/docs#weathervariables
    const WMO_MAP = {
        0:  { icon: '☀️',  desc: 'Clear sky' },
        1:  { icon: '🌤️', desc: 'Mainly clear' },
        2:  { icon: '⛅',  desc: 'Partly cloudy' },
        3:  { icon: '☁️',  desc: 'Overcast' },
        45: { icon: '🌫️', desc: 'Foggy' },
        48: { icon: '🌫️', desc: 'Depositing rime fog' },
        51: { icon: '🌦️', desc: 'Light drizzle' },
        53: { icon: '🌦️', desc: 'Moderate drizzle' },
        55: { icon: '🌧️', desc: 'Dense drizzle' },
        61: { icon: '🌧️', desc: 'Slight rain' },
        63: { icon: '🌧️', desc: 'Moderate rain' },
        65: { icon: '🌧️', desc: 'Heavy rain' },
        71: { icon: '🌨️', desc: 'Slight snow' },
        73: { icon: '🌨️', desc: 'Moderate snow' },
        75: { icon: '❄️',  desc: 'Heavy snow' },
        77: { icon: '🌨️', desc: 'Snow grains' },
        80: { icon: '🌦️', desc: 'Slight showers' },
        81: { icon: '🌦️', desc: 'Moderate showers' },
        82: { icon: '⛈️', desc: 'Violent showers' },
        95: { icon: '⛈️', desc: 'Thunderstorm' },
        96: { icon: '⛈️', desc: 'Thunderstorm with hail' },
        99: { icon: '⛈️', desc: 'Heavy thunderstorm with hail' },
    };

    // Helper: look up WMO code → { icon, desc }. Falls back gracefully.
    const getWMO = (code) => WMO_MAP[code] ?? { icon: '🌡️', desc: 'Unknown conditions' };

    // Helper: format a JS Date (or YYYY-MM-DD string) as dd/mm/yyyy
    const formatDate = (input) => {
        const d = typeof input === 'string' ? new Date(input + 'T00:00:00') : input;
        const dd   = String(d.getDate()).padStart(2, '0');
        const mm   = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${dd}/${mm}/${yyyy}`;
    };

    // Helper: show the current time in HH:MM format (24 h)
    const nowTime = () => {
        const n = new Date();
        return `${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`;
    };

    // Grab all the DOM elements we'll need to update
    const weatherLoading     = document.getElementById('weather-loading');
    const weatherError       = document.getElementById('weather-error');
    const weatherErrorMsg    = document.getElementById('weather-error-msg');
    const weatherData        = document.getElementById('weather-data');
    const weatherRetry       = document.getElementById('weather-retry');

    // Helper: switch between the three visual states (loading / error / data)
    const showWeatherState = (state) => {
        weatherLoading.style.display = state === 'loading' ? 'flex'  : 'none';
        weatherError.style.display   = state === 'error'   ? 'flex'  : 'none';
        weatherData.style.display    = state === 'data'    ? 'flex'  : 'none';
    };

    // Main fetch-and-render function
    const loadWeather = async () => {
        showWeatherState('loading');

        try {
            const response = await fetch(WEATHER_URL);

            // If the network replied with a non-OK status, throw an error right away
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const json = await response.json();

            // --- Pull out current conditions ---
            const cur = json.current;
            const tempC   = Math.round(cur.temperature_2m);
            const feelsC  = Math.round(cur.apparent_temperature);
            const humidity = cur.relative_humidity_2m;       // %
            const windKph  = Math.round(cur.wind_speed_10m); // km/h
            const uvIndex  = cur.uv_index;
            const curCode  = cur.weather_code;
            const curWMO   = getWMO(curCode);

            // --- Pull out tomorrow's daily forecast (index 1) ---
            const daily    = json.daily;
            const tomorrowDate  = daily.time[1];             // YYYY-MM-DD string
            const tomorrowCode  = daily.weather_code[1];
            const tomorrowWMO   = getWMO(tomorrowCode);
            const tomorrowHigh  = Math.round(daily.temperature_2m_max[1]);
            const tomorrowLow   = Math.round(daily.temperature_2m_min[1]);
            const rainChance    = daily.precipitation_probability_max[1];

            // --- Update the DOM ---
            // Current date (today)
            document.getElementById('weather-current-date').textContent = formatDate(new Date());

            // Temperature and description
            document.getElementById('weather-icon').textContent  = curWMO.icon;
            document.getElementById('weather-temp').textContent  = `${tempC}°C`;
            document.getElementById('weather-desc').textContent  = curWMO.desc;

            // Detail pills
            document.getElementById('weather-feels').textContent   = `${feelsC}°C`;
            document.getElementById('weather-humidity').textContent = `${humidity}%`;
            document.getElementById('weather-wind').textContent     = `${windKph} km/h`;
            document.getElementById('weather-uv').textContent       = uvIndex;

            // Tomorrow's forecast
            document.getElementById('weather-tomorrow-date').textContent  = formatDate(tomorrowDate);
            document.getElementById('weather-forecast-icon').textContent  = tomorrowWMO.icon;
            document.getElementById('weather-forecast-desc').textContent  = tomorrowWMO.desc;
            document.getElementById('weather-forecast-high').textContent  = `${tomorrowHigh}°C`;
            document.getElementById('weather-forecast-low').textContent   = `${tomorrowLow}°C`;
            document.getElementById('weather-forecast-rain').textContent  = `🌧 ${rainChance ?? 0}% rain`;

            // Timestamp
            document.getElementById('weather-updated-time').textContent   = `${formatDate(new Date())} at ${nowTime()}`;

            showWeatherState('data');

        } catch (err) {
            // Show a descriptive error without crashing the rest of the page
            console.error('[Weather] Fetch failed:', err);
            weatherErrorMsg.textContent = 'Could not load weather data right now. Check your connection and try again.';
            showWeatherState('error');
        }
    };

    // Kick off the first load on page ready
    loadWeather();

    // Let the user retry if something went wrong
    if (weatherRetry) {
        weatherRetry.addEventListener('click', loadWeather);
    }

});
