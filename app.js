/**
 * Australia's Dangerous Animals - Interactive Treasure Hunt Map
 * A fun educational app for kids to learn about Australia's dangerous animals
 */

// =============================================================================
// Global State
// =============================================================================

let animalsData = null;
let progress = {
    discoveredRegions: [],
    lastVisit: null
};

// Storage key for localStorage
const STORAGE_KEY = 'australia-animals-progress';

// =============================================================================
// Data Loading
// =============================================================================

/**
 * Load animal and region data from JSON file
 */
async function loadData() {
    try {
        const response = await fetch('data/animals.json');
        if (!response.ok) {
            throw new Error(`Failed to load data: ${response.status}`);
        }
        animalsData = await response.json();
        console.log('Animal data loaded:', animalsData);
        return animalsData;
    } catch (error) {
        console.error('Error loading animal data:', error);
        return null;
    }
}

// =============================================================================
// Progress Management (localStorage)
// =============================================================================

/**
 * Load progress from localStorage
 */
function loadProgress() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            progress = JSON.parse(stored);
            console.log('Progress loaded:', progress);
        }
    } catch (error) {
        console.error('Error loading progress:', error);
        progress = { discoveredRegions: [], lastVisit: null };
    }
    return progress;
}

/**
 * Save progress to localStorage
 */
function saveProgress() {
    try {
        progress.lastVisit = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        console.log('Progress saved:', progress);
    } catch (error) {
        console.error('Error saving progress:', error);
    }
}

/**
 * Add a region to discovered list
 */
function discoverRegion(regionId) {
    if (!progress.discoveredRegions.includes(regionId)) {
        progress.discoveredRegions.push(regionId);
        saveProgress();
        markRegionDiscovered(regionId);
        updateProgressDisplay();
        checkAllDiscovered();
    }
}

/**
 * Check if a region has been discovered
 */
function isRegionDiscovered(regionId) {
    return progress.discoveredRegions.includes(regionId);
}

// =============================================================================
// UI Updates
// =============================================================================

/**
 * Mark a region as discovered on the map
 */
function markRegionDiscovered(regionId) {
    const region = document.getElementById(regionId);
    if (region) {
        region.classList.add('discovered');
    }
}

/**
 * Update the progress counter display
 */
function updateProgressDisplay() {
    const counter = document.getElementById('progress-counter');
    const total = animalsData ? animalsData.animals.length : 8;
    const found = progress.discoveredRegions.length;
    counter.textContent = `${found} of ${total} found!`;

    // Hide empty state if any discovered
    const emptyState = document.getElementById('empty-state');
    if (found > 0 && emptyState) {
        emptyState.hidden = true;
    }
}

/**
 * Check if all animals have been discovered
 */
function checkAllDiscovered() {
    if (!animalsData) return;

    const total = animalsData.animals.length;
    const found = progress.discoveredRegions.length;

    if (found >= total) {
        // Show celebration in collection modal
        const celebration = document.getElementById('celebration');
        if (celebration) {
            celebration.hidden = false;
        }
    }
}

/**
 * Restore discovered state on page load
 */
function restoreDiscoveredState() {
    progress.discoveredRegions.forEach(regionId => {
        markRegionDiscovered(regionId);
    });
    updateProgressDisplay();
}

// =============================================================================
// Animal Card Modal
// =============================================================================

/**
 * Get animal data by region ID
 */
function getAnimalByRegion(regionId) {
    if (!animalsData) return null;
    return animalsData.animals.find(animal => animal.regionId === regionId);
}

/**
 * Get danger level CSS class
 */
function getDangerLevelClass(dangerLevel) {
    switch (dangerLevel) {
        case 'Dangerous!':
            return 'dangerous';
        case 'Very Dangerous!':
            return 'very-dangerous';
        case 'Super Dangerous!':
            return 'super-dangerous';
        default:
            return 'dangerous';
    }
}

/**
 * Show the animal card modal for a region
 */
function showAnimalCard(regionId) {
    const animal = getAnimalByRegion(regionId);
    if (!animal) {
        console.error('No animal found for region:', regionId);
        return;
    }

    // Discover this region
    discoverRegion(regionId);

    // Populate the modal
    const modal = document.getElementById('animal-modal');
    const image = document.getElementById('animal-image');
    const name = document.getElementById('animal-name');
    const dangerLevel = document.getElementById('danger-level');
    const factsList = document.getElementById('facts-list');
    const safetyText = document.getElementById('safety-text');

    image.src = animal.image;
    image.alt = animal.name;
    name.textContent = animal.name;

    dangerLevel.textContent = animal.dangerLevel;
    dangerLevel.className = 'danger-level ' + getDangerLevelClass(animal.dangerLevel);

    // Clear and populate facts
    factsList.innerHTML = '';
    animal.facts.forEach(fact => {
        const li = document.createElement('li');
        li.textContent = fact;
        factsList.appendChild(li);
    });

    // Set safety tip
    safetyText.textContent = animal.safetyTip;

    // Store current animal for audio playback
    modal.dataset.currentAnimal = JSON.stringify(animal);

    // Show the modal
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    // Highlight the region briefly
    const region = document.getElementById(regionId);
    if (region) {
        region.classList.add('active');
        setTimeout(() => region.classList.remove('active'), 500);
    }
}

/**
 * Close the animal card modal
 */
function closeAnimalCard() {
    const modal = document.getElementById('animal-modal');
    modal.hidden = true;
    document.body.style.overflow = '';

    // Stop any ongoing speech
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
}

// =============================================================================
// Collection View
// =============================================================================

/**
 * Show the collection modal
 */
function showCollection() {
    const modal = document.getElementById('collection-modal');
    const grid = document.getElementById('collection-grid');
    const collectionProgress = document.getElementById('collection-progress');

    if (!animalsData) {
        console.error('Animal data not loaded');
        return;
    }

    // Update progress text
    const total = animalsData.animals.length;
    const found = progress.discoveredRegions.length;
    collectionProgress.textContent = `${found} of ${total} animals discovered`;

    // Clear and populate grid
    grid.innerHTML = '';

    animalsData.animals.forEach(animal => {
        const discovered = isRegionDiscovered(animal.regionId);

        const item = document.createElement('div');
        item.className = 'collection-item' + (discovered ? '' : ' undiscovered');
        item.innerHTML = `
            <img src="${discovered ? animal.image : 'data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect fill=\"%23ddd\" width=\"100\" height=\"100\"/><text x=\"50\" y=\"55\" text-anchor=\"middle\" fill=\"%23999\" font-size=\"40\">?</text></svg>'}"
                 alt="${discovered ? animal.name : 'Unknown animal'}">
            <div class="item-name">${discovered ? animal.name : '???'}</div>
        `;

        if (discovered) {
            item.addEventListener('click', () => {
                closeCollection();
                showAnimalCard(animal.regionId);
            });
        }

        grid.appendChild(item);
    });

    // Check if all discovered
    checkAllDiscovered();

    // Show modal
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
}

/**
 * Close the collection modal
 */
function closeCollection() {
    const modal = document.getElementById('collection-modal');
    modal.hidden = true;
    document.body.style.overflow = '';
}

// =============================================================================
// Text-to-Speech (Web Speech API)
// =============================================================================

/**
 * Check if speech synthesis is supported
 */
function isSpeechSupported() {
    return 'speechSynthesis' in window;
}

/**
 * Speak text using Web Speech API
 */
function speakText(text, button = null) {
    if (!isSpeechSupported()) {
        console.error('Speech synthesis not supported');
        showAudioError(button);
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Try to find a good voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v =>
        v.lang.startsWith('en-AU') ||
        v.lang.startsWith('en-GB') ||
        v.lang.startsWith('en')
    );

    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }

    utterance.rate = 0.9; // Slightly slower for kids
    utterance.pitch = 1.1; // Slightly higher pitch

    // Add speaking class for animation
    if (button) {
        button.classList.add('speaking');
        utterance.onend = () => button.classList.remove('speaking');
        utterance.onerror = () => {
            button.classList.remove('speaking');
            showAudioError(button);
        };
    }

    window.speechSynthesis.speak(utterance);
}

/**
 * Show audio error message
 */
function showAudioError(button) {
    if (!button) return;

    // Check if error message already exists
    const existingError = button.parentElement.querySelector('.audio-error');
    if (existingError) return;

    const error = document.createElement('p');
    error.className = 'audio-error';
    error.textContent = 'Audio not available';
    button.parentElement.appendChild(error);

    // Remove after 3 seconds
    setTimeout(() => error.remove(), 3000);
}

/**
 * Speak animal facts
 */
function speakFacts() {
    const modal = document.getElementById('animal-modal');
    const animalData = modal.dataset.currentAnimal;

    if (!animalData) return;

    const animal = JSON.parse(animalData);
    const text = `${animal.name}. ${animal.facts.join('. ')}`;

    const button = document.getElementById('speak-facts-btn');
    speakText(text, button);
}

/**
 * Speak safety tip
 */
function speakSafetyTip() {
    const modal = document.getElementById('animal-modal');
    const animalData = modal.dataset.currentAnimal;

    if (!animalData) return;

    const animal = JSON.parse(animalData);
    const text = `Safety tip: ${animal.safetyTip}`;

    const button = document.getElementById('speak-safety-btn');
    speakText(text, button);
}

// =============================================================================
// Map Region Click Handlers
// =============================================================================

/**
 * Attach click listeners to all map regions
 */
function setupMapClickHandlers() {
    const regions = document.querySelectorAll('.region');

    regions.forEach(region => {
        region.addEventListener('click', (e) => {
            e.preventDefault();
            const regionId = region.id;
            console.log('Region clicked:', regionId);
            showAnimalCard(regionId);
        });

        // Keyboard accessibility
        region.setAttribute('tabindex', '0');
        region.setAttribute('role', 'button');
        region.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showAnimalCard(region.id);
            }
        });
    });
}

// =============================================================================
// Event Listeners Setup
// =============================================================================

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Close animal modal
    document.getElementById('close-modal').addEventListener('click', closeAnimalCard);
    document.getElementById('animal-modal').addEventListener('click', (e) => {
        if (e.target.id === 'animal-modal') {
            closeAnimalCard();
        }
    });

    // Close collection modal
    document.getElementById('close-collection').addEventListener('click', closeCollection);
    document.getElementById('collection-modal').addEventListener('click', (e) => {
        if (e.target.id === 'collection-modal') {
            closeCollection();
        }
    });

    // Collection button
    document.getElementById('collection-btn').addEventListener('click', showCollection);

    // Audio buttons
    document.getElementById('speak-facts-btn').addEventListener('click', speakFacts);
    document.getElementById('speak-safety-btn').addEventListener('click', speakSafetyTip);

    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAnimalCard();
            closeCollection();
        }
    });

    // Load voices when available (needed for some browsers)
    if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => {
            console.log('Voices loaded:', window.speechSynthesis.getVoices().length);
        };
    }
}

// =============================================================================
// Initialization
// =============================================================================

/**
 * Initialize the application
 */
async function init() {
    console.log('Initializing Australia Dangerous Animals app...');

    // Load data
    await loadData();

    // Load saved progress
    loadProgress();

    // Set up map click handlers
    setupMapClickHandlers();

    // Set up other event listeners
    setupEventListeners();

    // Restore discovered state
    restoreDiscoveredState();

    console.log('App initialized!');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
