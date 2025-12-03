// Step 1: Wrap code with DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // Step 2: Get elements from the DOM
    const noteContainer = document.getElementById('note-container');
    const newNoteButton = document.getElementById('new-note-button');
    const colorForm = document.getElementById('color-form');
    const colorInput = document.getElementById('color-input');
    
    // Step 3: Create variables to store note color and counter
    let noteColor = '#3498db'; // Default note color
    let noteCounter = 0; // Counter for unique note IDs
    
    // Step 4: When form is submitted, set color to all notes
    colorForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form from submitting and reloading page
        
        // Get value from color input and store it
        noteColor = colorInput.value;
        
        // Apply color to all existing notes
        const allNotes = document.querySelectorAll('.note');
        allNotes.forEach(note => {
            note.style.backgroundColor = noteColor;
        });
        
        // Reset color input to default value
        colorInput.value = '#3498db';
    });
    
    // Step 5: Function to add a new note
    function addNewNote() {
        // Increment counter for unique ID
        noteCounter++;
        
        // Create new note element
        const note = document.createElement('textarea');
        note.className = 'note'; // Set class name for styling
        note.value = noteCounter; // Display the note ID
        note.style.backgroundColor = noteColor; // Set background color
        note.dataset.id = noteCounter; // Store ID in data attribute for later use
        
        // Add note to container
        noteContainer.appendChild(note);
    }
    
    // Step 6: When new note button is clicked, add a new note
    newNoteButton.addEventListener('click', addNewNote);
    // Step 7: Remove note on double-click (using event delegation)
    document.addEventListener('dblclick', function(e) {
        // Check if the clicked element is a note
        if (e.target.classList.contains('note')) {
            e.target.remove(); // Remove the note
        }
    });
    
    // Step 8: Save note content on blur (using event delegation with capturing phase)
    noteContainer.addEventListener('blur', function(e) {
        // Check if the blurred element is a note
        if (e.target.classList.contains('note')) {
            // Save the current value (content is automatically saved in textarea's value)
            console.log('Note saved:', e.target.value);
        }
    }, true); // Use capturing phase since blur doesn't bubble
    
    // Step 10: Create new note when 'N' key is pressed
    document.addEventListener('keydown', function(e) {
        // Ignore if event is triggered from the color input element or a textarea
        if (e.target === colorInput || e.target.type === 'textarea') {
            return;
        }
        
        // Check if the pressed key is 'N' or 'n'
        if (e.key === 'N' || e.key === 'n') {
            addNewNote(); // Add a new note
        }
    });
});
