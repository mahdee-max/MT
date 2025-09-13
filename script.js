// Configuration object for easy customization
const CONFIG = {
  friendName: 'BEGUM NOOR JASMINE',
  theme: 'elegant', // 'elegant' | 'playful' | 'minimal'
  primaryMessage: 'You light up every room you walk into!',
  personalNote: {
    title: 'A Note From the Heart',
    content: `Your friendship has been one of life's greatest gifts. The way you approach each day with such grace and positivity inspires everyone around you. You have this incredible ability to make people feel seen, heard, and valued.

On your special day, I want you to know how much you mean to all of us. Your kindness creates ripples of joy that reach further than you know. Here's to celebrating you today and always.`
  }
};

// State management
const state = {
  animationsEnabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  surpriseRevealed: false,
  audioEnabled: false
};

// DOM elements
const elements = {
  friendName: document.getElementById('friend-name'),
  primaryMessage: document.getElementById('primary-message'),
  revealButton: document.getElementById('reveal-button'),
  surpriseSection: document.getElementById('surprise-section'),
  surpriseHeading: document.getElementById('surprise-heading'),
  giftButton: document.getElementById('gift-button'),
  confettiContainer: document.getElementById('confetti-container'),
  audioToggle: document.getElementById('audio-toggle'),
  birthdayAudio: document.getElementById('birthday-audio'),
  animationToggle: document.getElementById('toggle-animations'),
  animationStatus: document.getElementById('animation-status'),
  personalNote: document.getElementById('personal-note')
};

// Initialize the application
function init() {
  // Apply configuration
  applyConfig();
  
  // Set up event listeners
  setupEventListeners();
  
  // Initialize audio controls
  setupAudioControls();
  
  // Setup accessibility features
  setupAccessibility();
  
  // Respect user's motion preferences
  handleMotionPreferences();
}

// Apply configuration to DOM elements
function applyConfig() {
  if (elements.friendName) {
    elements.friendName.textContent = CONFIG.friendName;
  }
  
  if (elements.primaryMessage) {
    elements.primaryMessage.textContent = CONFIG.primaryMessage;
  }
  
  // Update personal note if custom content is provided
  if (elements.personalNote && CONFIG.personalNote.content !== elements.personalNote.innerHTML) {
    const paragraphs = CONFIG.personalNote.content.split('\n\n');
    elements.personalNote.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
  }
}

// Set up all event listeners
function setupEventListeners() {
  // Reveal surprise button
  if (elements.revealButton) {
    elements.revealButton.addEventListener('click', handleRevealSurprise);
    elements.revealButton.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleRevealSurprise();
      }
    });
  }
  
  // Gift button
  if (elements.giftButton) {
    elements.giftButton.addEventListener('click', handleGiftReveal);
    elements.giftButton.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleGiftReveal();
      }
    });
  }
  
  // Animation toggle
  if (elements.animationToggle) {
    elements.animationToggle.addEventListener('click', toggleAnimations);
  }
  
  // Handle reduced motion preference changes
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', handleMotionPreferences);
}

// Handle surprise reveal
function handleRevealSurprise() {
  if (state.surpriseRevealed) return;
  
  state.surpriseRevealed = true;
  
  // Show surprise section
  if (elements.surpriseSection) {
    elements.surpriseSection.classList.add('revealed');
    elements.surpriseSection.setAttribute('aria-hidden', 'false');
    
    // Focus management for accessibility
    setTimeout(() => {
      if (elements.surpriseHeading) {
        elements.surpriseHeading.focus();
      }
    }, 100);
  }
  
  // Create confetti effect
  if (state.animationsEnabled) {
    createConfettiEffect();
  }
  
  // Update button state
  if (elements.revealButton) {
    elements.revealButton.disabled = true;
    elements.revealButton.innerHTML = '<span class="btn-text">✨ Surprise Revealed! ✨</span>';
    elements.revealButton.setAttribute('aria-pressed', 'true');
  }
}

// Handle gift reveal
function handleGiftReveal() {
  // Create enhanced confetti effect
  if (state.animationsEnabled) {
    createEnhancedConfettiEffect();
  }
  
  // Show celebration message
  showGiftMessage();
  
  // Play audio if enabled
  if (state.audioEnabled && elements.birthdayAudio) {
    elements.birthdayAudio.play().catch(e => {
      console.log('Audio playback failed:', e);
    });
  }
}

// Create confetti effect
function createConfettiEffect() {
  if (!elements.confettiContainer || !state.animationsEnabled) return;
  
  const colors = ['#ffd700', '#9d4edd', '#4cc9f0', '#f72585'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
  }
}

// Create enhanced confetti effect for gift reveal
function createEnhancedConfettiEffect() {
  if (!elements.confettiContainer || !state.animationsEnabled) return;
  
  const colors = ['#ffd700', '#9d4edd', '#4cc9f0', '#f72585', '#ff6b6b', '#4ecdc4'];
  const confettiCount = 100;
  
  // Create multiple waves of confetti
  for (let wave = 0; wave < 3; wave++) {
    setTimeout(() => {
      for (let i = 0; i < confettiCount; i++) {
        createConfettiPiece(colors[Math.floor(Math.random() * colors.length)], wave * 200);
      }
    }, wave * 300);
  }
}

// Create individual confetti piece
function createConfettiPiece(color, delay = 0) {
  const confetti = document.createElement('div');
  confetti.className = 'confetti-piece';
  confetti.style.backgroundColor = color;
  confetti.style.left = Math.random() * 100 + 'vw';
  confetti.style.animationDelay = delay + 'ms';
  confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
  
  // Add random shapes
  const shapes = ['square', 'circle', 'triangle'];
  const shape = shapes[Math.floor(Math.random() * shapes.length)];
  
  if (shape === 'circle') {
    confetti.style.borderRadius = '50%';
  } else if (shape === 'triangle') {
    confetti.style.width = '0';
    confetti.style.height = '0';
    confetti.style.backgroundColor = 'transparent';
    confetti.style.borderLeft = '5px solid transparent';
    confetti.style.borderRight = '5px solid transparent';
    confetti.style.borderBottom = '10px solid ' + color;
  }
  
  elements.confettiContainer.appendChild(confetti);
  
  // Clean up confetti piece
  setTimeout(() => {
    if (confetti.parentNode) {
      confetti.parentNode.removeChild(confetti);
    }
  }, 4000);
}

// Show gift message
function showGiftMessage() {
  // Create and show a temporary message
  const messageDiv = document.createElement('div');
  messageDiv.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(255, 215, 0, 0.95);
    color: #0a0a23;
    padding: 2rem;
    border-radius: 12px;
    text-align: center;
    z-index: 1000;
    font-size: 1.2rem;
    font-weight: bold;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    animation: fadeInScale 0.5s ease-out;
  `;
  
  messageDiv.innerHTML = `
    <h3 style="margin: 0 0 1rem 0; font-size: 1.5rem;">🎁 Your Gift is... 🎁</h3>
    <p style="margin: 0; font-size: 1.1rem;">A year full of beautiful moments ahead!<br>
    May every day sparkle with joy! ✨</p>
  `;
  
  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInScale {
      from { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
      to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(messageDiv);
  
  // Focus on the message for accessibility
  messageDiv.setAttribute('tabindex', '-1');
  messageDiv.focus();
  
  // Remove message after 4 seconds
  setTimeout(() => {
    messageDiv.style.animation = 'fadeInScale 0.5s ease-out reverse';
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.parentNode.removeChild(messageDiv);
      }
      document.head.removeChild(style);
    }, 500);
  }, 4000);
}

// Setup audio controls
function setupAudioControls() {
  if (!elements.audioToggle || !elements.birthdayAudio) return;
  
  elements.audioToggle.addEventListener('change', (e) => {
    state.audioEnabled = e.target.checked;
    
    if (state.audioEnabled) {
      elements.birthdayAudio.classList.add('visible');
      elements.birthdayAudio.load(); // Prepare audio for playback
    } else {
      elements.birthdayAudio.classList.remove('visible');
      elements.birthdayAudio.pause();
      elements.birthdayAudio.currentTime = 0;
    }
  });
}

// Setup accessibility features
function setupAccessibility() {
  // Announce page load to screen readers
  const announcement = document.createElement('div');
  announcement.className = 'sr-only';
  announcement.setAttribute('aria-live', 'polite');
  announcement.textContent = `Birthday surprise page loaded for ${CONFIG.friendName}`;
  document.body.appendChild(announcement);
  
  // Remove announcement after screen readers have processed it
  setTimeout(() => {
    if (announcement.parentNode) {
      announcement.parentNode.removeChild(announcement);
    }
  }, 2000);
}

// Handle motion preferences
function handleMotionPreferences() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  state.animationsEnabled = !prefersReducedMotion;
  
  // Update animation toggle text
  if (elements.animationStatus) {
    elements.animationStatus.textContent = state.animationsEnabled ? 'Disable animations' : 'Enable animations';
  }
  
  // Apply reduced motion styles
  if (prefersReducedMotion) {
    document.body.classList.add('reduced-motion');
  } else {
    document.body.classList.remove('reduced-motion');
  }
}

// Toggle animations manually
function toggleAnimations() {
  state.animationsEnabled = !state.animationsEnabled;
  
  if (elements.animationStatus) {
    elements.animationStatus.textContent = state.animationsEnabled ? 'Disable animations' : 'Enable animations';
  }
  
  // Apply or remove reduced motion class
  if (state.animationsEnabled) {
    document.body.classList.remove('reduced-motion');
  } else {
    document.body.classList.add('reduced-motion');
  }
  
  // Announce change to screen readers
  const announcement = document.createElement('div');
  announcement.className = 'sr-only';
  announcement.setAttribute('aria-live', 'polite');
  announcement.textContent = `Animations ${state.animationsEnabled ? 'enabled' : 'disabled'}`;
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    if (announcement.parentNode) {
      announcement.parentNode.removeChild(announcement);
    }
  }, 2000);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export config for easy customization
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CONFIG, state };
}
