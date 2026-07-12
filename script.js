// ============================================================
// 🎯 RECIPE DATA
// ============================================================
const recipe = {
    title: 'Chicken Butter Masala',
    totalSteps: 17,
    prepTime: 55
};

// ============================================================
// 🎯 STATE
// ============================================================
let currentStepIndex = 0;
let isCooking = false;
let timerInterval = null;
let secondsElapsed = 0;

// ============================================================
// 🎯 DOM REFS
// ============================================================
const ingredientsToggle = document.getElementById('ingredientsToggle');
const ingredientsToggleBtn = document.getElementById('ingredientsToggleBtn');
const ingredientsContent = document.getElementById('ingredientsContent');

const stepsToggle = document.getElementById('stepsToggle');
const stepsToggleBtn = document.getElementById('stepsToggleBtn');
const stepsContent = document.getElementById('stepsContent');

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const resetBtn = document.getElementById('resetBtn');
const printBtn = document.getElementById('printBtn');

const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const currentStep = document.getElementById('currentStep');
const totalSteps = document.getElementById('totalSteps');
const timerText = document.getElementById('timerText');
const timerDisplay = document.getElementById('timerDisplay');
const expectedTime = document.getElementById('expectedTime');

const stepsList = document.getElementById('stepsList');
const ingredientsList = document.getElementById('ingredientsList');

// ============================================================
// 📋 TOGGLE SECTIONS
// ============================================================
// Ingredients Toggle
ingredientsToggle.addEventListener('click', () => {
    ingredientsContent.classList.toggle('expanded');
    ingredientsToggleBtn.classList.toggle('rotated');
});

// Steps Toggle
stepsToggle.addEventListener('click', () => {
    stepsContent.classList.toggle('expanded');
    stepsToggleBtn.classList.toggle('rotated');
});

// Open steps by default
stepsContent.classList.add('expanded');
stepsToggleBtn.classList.add('rotated');

// ============================================================
// ✅ INGREDIENT TOGGLE
// ============================================================
// Individual ingredient toggle
ingredientsList.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', function(e) {
        this.classList.toggle('checked');
    });
});

// Check All
document.getElementById('checkAllBtn').addEventListener('click', () => {
    ingredientsList.querySelectorAll('li').forEach(item => {
        item.classList.add('checked');
    });
});

// Uncheck All
document.getElementById('uncheckAllBtn').addEventListener('click', () => {
    ingredientsList.querySelectorAll('li').forEach(item => {
        item.classList.remove('checked');
    });
});

// ============================================================
// 👨‍🍳 START COOKING
// ============================================================
startBtn.addEventListener('click', function() {
    if (isCooking) return;
    
    isCooking = true;
    currentStepIndex = 0;
    
    // Reset all steps
    stepsList.querySelectorAll('li').forEach(li => {
        li.classList.remove('active', 'done');
    });
    
    // Highlight first step
    const firstStep = stepsList.querySelector('li[data-step="0"]');
    if (firstStep) {
        firstStep.classList.add('active');
        firstStep.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Update UI
    this.disabled = true;
    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cooking...';
    nextBtn.disabled = false;
    currentStep.textContent = '1';
    updateProgress();
    
    // Start timer
    startTimer();
});

// ============================================================
// ⏭️ NEXT STEP
// ============================================================
nextBtn.addEventListener('click', function() {
    const allSteps = stepsList.querySelectorAll('li');
    const currentLi = stepsList.querySelector(`li[data-step="${currentStepIndex}"]`);
    
    if (currentLi) {
        currentLi.classList.remove('active');
        currentLi.classList.add('done');
    }
    
    currentStepIndex++;
    
    if (currentStepIndex < recipe.totalSteps) {
        const nextLi = stepsList.querySelector(`li[data-step="${currentStepIndex}"]`);
        if (nextLi) {
            nextLi.classList.add('active');
            nextLi.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        currentStep.textContent = currentStepIndex + 1;
        updateProgress();
    } else {
        // All steps completed
        this.disabled = true;
        startBtn.disabled = false;
        startBtn.innerHTML = '<i class="fas fa-check"></i> Done! 🎉';
        
        // Celebrate
        document.querySelector('.recipe-card').classList.add('celebrate');
        setTimeout(() => {
            document.querySelector('.recipe-card').classList.remove('celebrate');
        }, 600);
        
        // Stop timer
        stopTimer();
        timerText.textContent = '✅ Done! 🎉';
        timerDisplay.classList.remove('pulse');
        
        // Complete progress
        progressFill.style.width = '100%';
        progressText.textContent = `${recipe.totalSteps} / ${recipe.totalSteps} Steps`;
    }
});

// ============================================================
// 🔄 RESET
// ============================================================
resetBtn.addEventListener('click', function() {
    // Reset state
    isCooking = false;
    currentStepIndex = 0;
    secondsElapsed = 0;
    
    // Reset timer
    stopTimer();
    timerText.textContent = '⏱️ 00:00';
    timerDisplay.classList.remove('pulse');
    
    // Reset buttons
    startBtn.disabled = false;
    startBtn.innerHTML = '<i class="fas fa-play"></i> Start Cooking';
    nextBtn.disabled = true;
    
    // Reset steps
    stepsList.querySelectorAll('li').forEach(li => {
        li.classList.remove('active', 'done');
    });
    
    // Reset progress
    currentStep.textContent = '0';
    progressFill.style.width = '0%';
    progressText.textContent = `0 / ${recipe.totalSteps} Steps`;
    
    // Reset ingredients
    ingredientsList.querySelectorAll('li').forEach(li => {
        li.classList.remove('checked');
    });
});

// ============================================================
// ⏱️ TIMER FUNCTIONS
// ============================================================
function startTimer() {
    if (timerInterval) return;
    secondsElapsed = 0;
    timerDisplay.classList.add('pulse');
    
    timerInterval = setInterval(() => {
        secondsElapsed++;
        const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
        const secs = String(secondsElapsed % 60).padStart(2, '0');
        timerText.textContent = `⏱️ ${mins}:${secs}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerDisplay.classList.remove('pulse');
}

// ============================================================
// 📊 PROGRESS UPDATE
// ============================================================
function updateProgress() {
    const progress = ((currentStepIndex + 1) / recipe.totalSteps) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${currentStepIndex + 1} / ${recipe.totalSteps} Steps`;
}

// ============================================================
// 🖨️ PRINT
// ============================================================
printBtn.addEventListener('click', () => {
    window.print();
});

// ============================================================
// 🚀 INIT
// ============================================================
totalSteps.textContent = recipe.totalSteps;
expectedTime.textContent = recipe.prepTime;
progressText.textContent = `0 / ${recipe.totalSteps} Steps`;

console.log('🍛 Desi Recipe Master loaded!');
console.log(`📖 ${recipe.title} - ${recipe.totalSteps} steps`);