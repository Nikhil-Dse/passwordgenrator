// DOM Elements
const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const clipboardBtn = document.getElementById('clipboard');

// Character Sets
const chars = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    number: '0123456789',
    symbol: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// Generate Password Event Listener
generateBtn.addEventListener('click', () => {
    const length = +lengthEl.value;
    const hasUpper = uppercaseEl.checked;
    const hasLower = lowercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    // Input Validation
    if (length < 4 || length > 50) {
        alert("Please select a password length between 4 and 50.");
        return;
    }

    if (!hasUpper && !hasLower && !hasNumber && !hasSymbol) {
        alert("Please select at least one character type!");
        return;
    }

    // Build the pool of available characters based on user selection
    let availableChars = '';
    if (hasUpper) availableChars += chars.upper;
    if (hasLower) availableChars += chars.lower;
    if (hasNumber) availableChars += chars.number;
    if (hasSymbol) availableChars += chars.symbol;

    // Generate the password
    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        generatedPassword += availableChars[randomIndex];
    }

    // Update the UI
    resultEl.innerText = generatedPassword;
});

// Copy to Clipboard Event Listener
clipboardBtn.addEventListener('click', () => {
    const password = resultEl.innerText;
    
    if (!password || password === 'P4$5w0rD!') {
        return; 
    }

    navigator.clipboard.writeText(password).then(() => {
        alert('Password copied to clipboard!');
    });
});