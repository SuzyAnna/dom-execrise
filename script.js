// Step 1: Wrap code with DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // Step 2: Get elements from the DOM
    const boxContainer = document.getElementById('box-container');
    const newBoxButton = document.getElementById('new-box-button');
    const colorForm = document.getElementById('color-form');
    const colorInput = document.getElementById('color-input');
    
    // Step 3: Create variables to store box color and counter
    let boxColor = '#3498db'; // Default box color
    let boxCounter = 0; // Counter for unique box IDs
    
    // Step 4: When form is submitted, set color to all boxes
    colorForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form from submitting and reloading page
        
        // Get value from color input and store it
        boxColor = colorInput.value;
        
        // Apply color to all existing boxes
        const allBoxes = document.querySelectorAll('.box');
        allBoxes.forEach(box => {
            box.style.backgroundColor = boxColor;
        });
        
        // Reset color input to default value
        colorInput.value = '#3498db';
    });
    
    // Step 5: Function to add a new box
    function addNewBox() {
        // Increment counter for unique ID
        boxCounter++;
        
        // Create new box element
        const box = document.createElement('div');
        box.className = 'box'; // Set class name for styling
        box.textContent = boxCounter; // Display the box ID
        box.style.backgroundColor = boxColor; // Set background color
        box.dataset.id = boxCounter; // Store ID in data attribute for later use
        
        // Add box to container
        boxContainer.appendChild(box);
    }
    
    // Step 6: When new box button is clicked, add a new box
    newBoxButton.addEventListener('click', addNewBox);
    // Step 7: Remove box on double-click (using event delegation)
    document.addEventListener('dblclick', function(e) {
        // Check if the clicked element is a box
        if (e.target.classList.contains('box')) {
            e.target.remove(); // Remove the box
        }
    });
    
    // Step 8: Display box coordinates on mouse over (using event delegation)
    document.addEventListener('mouseover', function(e) {
        // Check if the hovered element is a box
        if (e.target.classList.contains('box')) {
            // Get box position relative to the page
            const rect = e.target.getBoundingClientRect();
            const x = rect.left + window.scrollX;
            const y = rect.top + window.scrollY;
            
            // Display coordinates in the box
            e.target.textContent = `(${Math.round(x)}, ${Math.round(y)})`;
        }
    });
    
    // Step 9: Display box ID back when mouse leaves (using event delegation)
    document.addEventListener('mouseout', function(e) {
        // Check if the element being left is a box
        if (e.target.classList.contains('box')) {
            // Get ID from data attribute and display it
            e.target.textContent = e.target.dataset.id;
        }
    });
    
    // Step 10: Create new box when 'N' key is pressed
    document.addEventListener('keydown', function(e) {
        // Ignore if event is triggered from the color input element
        if (e.target === colorInput) {
            return;
        }
        
        // Check if the pressed key is 'N' or 'n'
        if (e.key === 'N' || e.key === 'n') {
            addNewBox(); // Add a new box
        }
    });
});
