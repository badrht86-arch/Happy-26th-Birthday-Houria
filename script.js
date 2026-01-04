// Birthday configuration
const BIRTH_YEAR = 2000;
const BIRTH_MONTH = 0; // January (0-indexed)
const BIRTH_DAY = 14;
const DAYS_BEFORE_UPDATE = 20; // Update heading 20 days before birthday

// Get elements
const headingElement = document.getElementById('birthday-heading');
const timerContainer = document.getElementById('timer-container');
const timerDisplay = document.getElementById('timer-display');

function getNextBirthday() {
    const now = new Date();
    const currentYear = now.getFullYear();
    
    // Get this year's birthday
    let birthday = new Date(currentYear, BIRTH_MONTH, BIRTH_DAY);
    
    // If birthday has passed this year, get next year's birthday
    if (now > birthday) {
        birthday = new Date(currentYear + 1, BIRTH_MONTH, BIRTH_DAY);
    }
    
    return birthday;
}

function getCurrentAge() {
    const now = new Date();
    const birthDate = new Date(BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY);
    
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();
    let hours = now.getHours() - birthDate.getHours();
    let minutes = now.getMinutes() - birthDate.getMinutes();
    
    // Adjust for negative values
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }
    
    return { years, months, days, hours, minutes };
}

function getDaysUntilBirthday() {
    const now = new Date();
    const nextBirthday = getNextBirthday();
    const diff = nextBirthday - now;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function updateHeading() {
    const daysUntil = getDaysUntilBirthday();
    const age = getCurrentAge();
    const currentAge = age.years;
    
    // If within 20 days of next birthday, show next age
    if (daysUntil <= DAYS_BEFORE_UPDATE && daysUntil >= 0) {
        const nextAge = currentAge + 1;
        headingElement.textContent = `Happy ${nextAge}th Birthday, Houria`;
    } else {
        // Show current age
        headingElement.textContent = `Happy ${currentAge}th Birthday, Houria`;
    }
}

function formatTimeUntil(days, hours, minutes, seconds) {
    const parts = [];
    
    if (days > 0) {
        parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
    }
    if (hours > 0 || days > 0) {
        parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
    }
    if (minutes > 0 || hours > 0 || days > 0) {
        parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`);
    }
    parts.push(`${seconds} ${seconds === 1 ? 'second' : 'seconds'}`);
    
    return parts.join(', ');
}

function formatAge(years, months, days, hours, minutes) {
    const parts = [];
    
    if (years > 0) {
        parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
    }
    if (months > 0) {
        parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
    }
    if (days > 0) {
        parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
    }
    if (hours > 0) {
        parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
    }
    if (minutes > 0) {
        parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`);
    }
    
    return parts.join(', ');
}

function updateTimer() {
    const now = new Date();
    const nextBirthday = getNextBirthday();
    const diff = nextBirthday - now;
    
    if (diff > 0) {
        // Countdown to birthday
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        timerDisplay.innerHTML = `
            <div class="timer-label">Time until your birthday</div>
            <div class="timer-time">${formatTimeUntil(days, hours, minutes, seconds)}</div>
        `;
    } else {
        // Show age
        const age = getCurrentAge();
        timerDisplay.innerHTML = `
            <div class="timer-label">You are</div>
            <div class="timer-time">${formatAge(age.years, age.months, age.days, age.hours, age.minutes)} old</div>
        `;
    }
    
    updateHeading();
}

// Update immediately and then every second
updateTimer();
setInterval(updateTimer, 1000);

// Cover Screen and Music Control
const coverScreen = document.getElementById('cover-screen');
const mainContent = document.getElementById('main-content');
const backgroundMusic = document.getElementById('background-music');
const musicControl = document.getElementById('music-control');
const musicIcon = document.getElementById('music-icon');
let isMuted = false;
let isRevealed = false;

// Set volume (0.0 to 1.0)
backgroundMusic.volume = 0.5;

// Reveal website and start music
function revealWebsite() {
    if (isRevealed) return;
    
    isRevealed = true;
    
    // Hide cover screen with fade out
    coverScreen.style.opacity = '0';
    coverScreen.style.pointerEvents = 'none';
    
    setTimeout(() => {
        coverScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        // Show music control button
        musicControl.classList.add('revealed');
        
        // Fade in main content
        setTimeout(() => {
            mainContent.style.opacity = '1';
        }, 50);
    }, 500);
    
    // Start music
    backgroundMusic.play().catch(error => {
        console.log('Could not play audio:', error);
    });
}

// Click on cover screen to reveal
coverScreen.addEventListener('click', revealWebsite);
coverScreen.addEventListener('touchstart', revealWebsite);

// Toggle mute/unmute
musicControl.addEventListener('click', (e) => {
    e.stopPropagation();
    
    if (isMuted) {
        backgroundMusic.play();
        musicIcon.textContent = '🎵';
        isMuted = false;
    } else {
        backgroundMusic.pause();
        musicIcon.textContent = '🔇';
        isMuted = true;
    }
});

