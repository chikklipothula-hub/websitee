function triggerUPI(packageName) {
    // 1. Configure your Payment Data
    const upiId = "yourname@okaxis"; // CRITICAL: Use a real UPI ID
    const name = "DroneDash KNR";
    const amount = "325.00"; 
    const orderId = "ORD" + Math.floor(Math.random() * 1000000); 
    
    // 2. Define the Intent URL
    // This format forces Android to open the specific app package
    const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR&tr=${orderId}&tn=DroneDash%20Order`;
    
    const androidIntent = `intent://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR&tr=${orderId}&tn=DroneDash%20Order#Intent;scheme=upi;package=${packageName};S.browser_fallback_url=${encodeURIComponent(window.location.href)};end`;

    const isAndroid = /Android/i.test(navigator.userAgent);
    
    // 3. Launch App
    if (isAndroid) {
        window.location.href = androidIntent;
    } else {
        window.location.href = upiLink;
    }

    // 4. Handle Return to Browser
    window.onfocus = function() {
        // Only trigger if success isn't already showing
        const successOverlay = document.getElementById('success-overlay');
        if (successOverlay && successOverlay.style.display !== 'flex') {
            
            const processOverlay = document.getElementById('processing-overlay');
            if (processOverlay) processOverlay.style.display = 'flex';
            
            // Simulate bank confirmation delay
            setTimeout(() => {
                if (processOverlay) processOverlay.style.display = 'none';
                saveOrderAndFinish(orderId, amount);
            }, 3000);
        }
    };
}

function saveOrderAndFinish(oid, amt) {
    fetch('/place_order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            order_id: oid,
            amount: amt,
            status: "Success",
            location: "Karimnagar"
        })
    })
    .then(response => response.json())
    .then(data => {
        if(data.status === 'success') {
            document.getElementById('success-overlay').style.display = 'flex';
        }
    })
    .catch(err => {
        console.error("Order save failed:", err);
        alert("Payment check timed out. Please check your order history.");
        document.getElementById('processing-overlay').style.display = 'none';
    });
}