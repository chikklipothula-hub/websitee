document.addEventListener('DOMContentLoaded', () => {
    // Simulate the time it takes for a drone to "finish"
    // In a real app, this would be triggered by the tracking logic
    setTimeout(() => {
        showDeliveryComplete();
    }, 4000); // 4 seconds delay to show the transition
});

function showDeliveryComplete() {
    const mainStatus = document.getElementById('main-status');
    const subStatus = document.getElementById('sub-status');
    const deliveryState = document.getElementById('delivery-state');
    const icon = document.getElementById('status-icon');

    // Update Text
    mainStatus.innerText = "Delivery Complete!";
    subStatus.innerText = "Your order has been dropped off.";
    
    // Update Delivery Detail
    deliveryState.innerText = "Arrived";
    deliveryState.classList.remove('highlight');
    deliveryState.classList.add('text-green');

    // Add a "Pop" animation to the checkmark
    icon.style.transform = "scale(1.2)";
    setTimeout(() => icon.style.transform = "scale(1)", 200);

    // Change "Track" button to "Rate Order"
    const actionArea = document.getElementById('action-area');
    actionArea.innerHTML = `
        <button class="track-btn" style="background: #4CAF50;" onclick="alert('Thank you for rating!')">
            Rate Delivery Experience
        </button>
    `;
}