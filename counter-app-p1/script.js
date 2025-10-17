// Select elements
const countDisplay = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');
const inputNumber = document.getElementById('inputNumber');
const addBtn = document.getElementById('addBtn');
const saveBtn = document.getElementById('save');
const themeToggle = document.getElementById('themeToggle');

// Initialize count
let count = 0;

// Load saved data from localStorage when page loads
window.addEventListener('load', () => {
    const savedCount = localStorage.getItem('count');
    const savedTheme = localStorage.getItem('theme');

    if (savedCount) {
        count = parseInt(savedCount);
        updateDisplay();
    }

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
});

// Function to update the display
function updateDisplay() {
    countDisplay.textContent = count;
}

// Increment
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

// Decrement (prevent below 0)
decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

// Reset
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

// Add input number
addBtn.addEventListener('click', () => {
    const value = parseInt(inputNumber.value);
    if (!isNaN(value)) {
        count += value;
        updateDisplay();
        inputNumber.value = '';
    } else {
        alert('Please enter a valid number.');
    }
});

// Save count to localStorage
saveBtn.addEventListener('click', () => {
    localStorage.setItem('count', count);
    alert('Count saved successfully!');
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // Save theme preference
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});
