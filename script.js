// Array to store false checkbox numbers
let falseCheckboxes = [];

// Numbers to exclude from the checkbox list
const excludedNumbers = [36, 68, 73, 74, 90];

// Function to generate checkboxes for numbers 33-99
function generateCheckboxes() {
    const checkboxGrid = document.getElementById('checkboxGrid');
    
    for (let i = 33; i <= 99; i++) {
        // Skip excluded numbers
        if (excludedNumbers.includes(i)) {
            continue;
        }
        // Create checkbox container
        const checkboxItem = document.createElement('div');
        checkboxItem.className = 'checkbox-item unchecked';
        checkboxItem.id = `checkbox-${i}`;
        
        // Create checkbox input
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `number-${i}`;
        checkbox.value = i;
        
        // Create label
        const label = document.createElement('label');
        label.htmlFor = `number-${i}`;
        label.textContent = i;
        
        // Add event listener to checkbox
        checkbox.addEventListener('change', function() {
            handleCheckboxChange(this, i);
        });
        
        // Append elements
        checkboxItem.appendChild(checkbox);
        checkboxItem.appendChild(label);
        checkboxGrid.appendChild(checkboxItem);
    }
    
    // Initialize false checkboxes list
    updateFalseCheckboxesList();
}

// Function to handle checkbox state change
function handleCheckboxChange(checkbox, number) {
    const checkboxItem = document.getElementById(`checkbox-${number}`);
    
    if (checkbox.checked) {
        // Checkbox is true - green background
        checkboxItem.className = 'checkbox-item checked';
        // Remove from false list if it exists
        removeFromFalseList(number);
    } else {
        // Checkbox is false - red background
        checkboxItem.className = 'checkbox-item unchecked';
        // Add to false list if not already there
        addToFalseList(number);
    }
    
    // Update false checkboxes list
    updateFalseCheckboxesList();
}

// Function to add number to false list
function addToFalseList(number) {
    if (!falseCheckboxes.includes(number)) {
        falseCheckboxes.push(number);
    }
}

// Function to remove number from false list
function removeFromFalseList(number) {
    const index = falseCheckboxes.indexOf(number);
    if (index > -1) {
        falseCheckboxes.splice(index, 1);
    }
}

// Function to update the false checkboxes display
function updateFalseCheckboxesList() {
    const falseList = document.getElementById('falseList');
    falseList.innerHTML = '';
    
    // Sort false checkboxes for better display
    const sortedFalseCheckboxes = [...falseCheckboxes].sort((a, b) => a - b);
    
    sortedFalseCheckboxes.forEach(number => {
        const falseNumber = document.createElement('span');
        falseNumber.className = 'false-number';
        falseNumber.textContent = number;
        falseNumber.title = `Number ${number} is unchecked`;
        falseList.appendChild(falseNumber);
    });
    
    // Show message if no false checkboxes
    if (falseCheckboxes.length === 0) {
        const message = document.createElement('p');
        message.textContent = 'All checkboxes are checked!';
        message.style.color = '#4CAF50';
        message.style.fontWeight = 'bold';
        message.style.textAlign = 'center';
        message.style.padding = '20px';
        falseList.appendChild(message);
    }
}

// Function to add click event to checkbox items for better UX
function addClickEvents() {
    const checkboxItems = document.querySelectorAll('.checkbox-item');
    checkboxItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't trigger if clicking directly on checkbox
            if (e.target.type !== 'checkbox') {
                const checkbox = this.querySelector('input[type="checkbox"]');
                checkbox.checked = !checkbox.checked;
                handleCheckboxChange(checkbox, parseInt(checkbox.value));
            }
        });
    });
}

// Function to initialize the application
function init() {
    generateCheckboxes();
    addClickEvents();
    
    // Add some initial false checkboxes for demonstration
    // You can remove this section if you want all checkboxes to start unchecked
    console.log('Checkbox application initialized successfully!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Add keyboard support for accessibility
document.addEventListener('keydown', function(e) {
    // Allow spacebar to toggle checkboxes when focused
    if (e.key === ' ' || e.key === 'Enter') {
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.type === 'checkbox') {
            e.preventDefault();
            focusedElement.checked = !focusedElement.checked;
            handleCheckboxChange(focusedElement, parseInt(focusedElement.value));
        }
    }
});
