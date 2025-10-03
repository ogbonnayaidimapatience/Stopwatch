// Select Dom elements

const timerDisplay = document.querySelector('.timer-display');
const hours = timerDisplay.querySelector('.hours');
const minutes = timerDisplay.querySelector('.minutes');
const seconds = timerDisplay.querySelector('.seconds');
const milliseconds = timerDisplay.querySelector('.milliseconds');
const buttons = document.querySelector('.buttons');
const lapsCount = document.querySelector('.laps-count');
const lapsList = document.querySelector('#laps-list');

// Timer variables
let timer;
let hoursValue = 0;
let minutesValue = 0;
let secondsValue = 0;
let millisecondsValue = 0;

// Function to set timer to a specific time

const setTimer = (time) => {
    const { hours, minutes, seconds, milliseconds } = time;
    hoursValue = hours;
    minutesValue = minutes;
    secondsValue = seconds;
    millisecondsValue = milliseconds;
    updateDisplay();
    startTimer();
}

// Function to update the display

const updateDisplay = () => {
    hours.textContent = String(hoursValue).padStart(2, '0');
    minutes.textContent = String(minutesValue).padStart(2, '0');
    seconds.textContent = String(secondsValue).padStart(2, '0');
    milliseconds.textContent = String(millisecondsValue).padStart(3, '0');
}

// Function to start the timer
const startTimer = () => {
    if (timer) return; // Prevent multiple intervals
    timer = setInterval(() => {
        millisecondsValue += 10;
        if (millisecondsValue >= 1000) {
            millisecondsValue = 0;
            secondsValue++;
            if (secondsValue >= 60) {
                secondsValue = 0;
                minutesValue++;
                if (minutesValue >= 60) {
                    minutesValue = 0;
                    hoursValue++;
                }
            }
        }
        updateDisplay();
    }, 10);
}

// Function to stop the timer
const stopTimer = () => {
    clearInterval(timer);
    timer = null;
}

// Function to reset the timer
const resetTimer = () => {
    stopTimer();
    hoursValue = 0;
    minutesValue = 0;
    secondsValue = 0;
    millisecondsValue = 0;
    updateDisplay();
    lapsList.innerHTML = '';
    lapsCount.textContent = '0 laps';
}

// Function to record a lap
const recordLapCount = () => {
    const lap =  document.createElement('li');
    lap.innerText = `${String(hoursValue).padStart(2, '0')} : ${String(minutesValue).padStart(2, '0')} : ${String(secondsValue).padStart(2, '0')} : ${String(millisecondsValue).padStart(3, '0')}`;
    lapsList.appendChild(lap);
    lapsCount.textContent = `${lapsList.children.length} laps`;
    
}


// Initialize display
updateDisplay();

// Adding event listeners to buttons

buttons.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn || !buttons.contains(btn)) return;

    if (btn.classList.contains('start-btn')) {
        startTimer();
    } else if (btn.classList.contains('stop-btn')) {
        stopTimer();
    } else if (btn.classList.contains('reset-btn')) {
        resetTimer();
    } else if (btn.classList.contains('lap-btn')) {
        if (timer) {
            recordLapCount();
        }
    }
})