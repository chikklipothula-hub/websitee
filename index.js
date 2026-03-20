function goToStage(num) {
    // Hide all stages
    document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));
    // Show target stage
    document.getElementById(`stage-${num}`).classList.add('active');
}

function validateLogin() {
    const phone = document.getElementById('mobile').value;
    
    // Ensure it is exactly 10 digits and numeric
    if (phone.length === 10 && !isNaN(phone)) {
        goToStage(3);
    } else {
        alert("Please enter a valid 10-digit mobile number.");
    }
}