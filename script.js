const vinylDisc = document.getElementById('vinylDisc');
const tonearm = document.getElementById('tonearm');
const playRecordBtn = document.getElementById('playRecordBtn');
const powerKnob = document.getElementById('powerKnob');
const duckyCompanion = document.getElementId('duckyCompanion');

// Keeps track of whether the record is currently playing 
let isRecordSpinning = false;

// Turns the record player ON (true) or OFF (false)
function setRecordState(spinning) {
    isRecordSpinning = spinning;

// Add or remove the CSS animation classes based on whether 'spinning' is true or false
vinylDisc.classList.toggle('spinning', spinning);
tonearm.classList.toggle('active', spinning);
duckyCompanion.classList.toggle('bobbing', spinning);

// Update the button words to match what happens next 
playRecordBtn.textContent = spinning ? 'PAUSE HER RECORD' : 'PLAY HER RECORD';
}


// Helper function to flip between playing and paused
function toggleRecord() { 
    setRecordState(!isRecordSpinning);
}

// Both the big Play button and the small Power Knob do the exact same toggle
playRecordBtn.addEventListener('click', toggleRecord);
powerKnob.addEventListener('click', toggleRecord);


// Makes the ducky jump for 260 milliseconds when you click on it
duckyCompanion.addEventListener('click', () => { 
    duckyCompanion.classList.add('hop');

    setTimeout(() => {
        duckyCompanion.classList.remove('hop');
    }, 260);
});


