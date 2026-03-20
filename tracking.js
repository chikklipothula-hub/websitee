document.addEventListener('DOMContentLoaded', () => {
    const drone = document.getElementById('drone');
    const progress = document.getElementById('progress');
    const timerText = document.getElementById('timer');
    
    let timeLeft = 12;
    let percentage = 0;

    // Movement coordinates (simulating a path in Karimnagar)
    const startX = 50;
    const startY = 50;
    const endX = 260;
    const endY = 400;

    const interval = setInterval(() => {
        percentage += 1;
        
        // Update Drone Position
        const currentX = startX + (endX - startX) * (percentage / 100);
        const currentY = startY + (endY - startY) * (percentage / 100);
        
        drone.style.left = `${currentX}px`;
        drone.style.top = `${currentY}px`;
        
        // Update Progress Bar
        progress.style.width = `${percentage}%`;

        // Update Timer every 8%
        if (percentage % 8 === 0 && timeLeft > 1) {
            timeLeft -= 1;
            timerText.innerText = timeLeft;
        }

        // Finish Delivery
        if (percentage >= 100) {
            clearInterval(interval);
            timerText.parentElement.innerText = "Drone has Arrived!";
            drone.style.animation = "bounce 2s infinite";
        }
    }, 500); // Updates every half-second
});