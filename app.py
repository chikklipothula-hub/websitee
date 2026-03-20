from flask import Flask, render_template, request, jsonify, redirect, url_for, send_from_directory
import json
import os
import uuid

app = Flask(__name__)

# Ensure data directory exists for order history
if not os.path.exists('data'):
    os.makedirs('data')

# Updated Mock Data to match your Karimnagar Hotspots
STORES = [
    {"id": 1, "name": "Paradise Biryani", "rating": "4.8", "desc": "World Famous"},
    {"id": 2, "name": "Kritunga Restaurant", "rating": "4.5", "desc": "Rayalaseema Style"},
    {"id": 3, "name": "Trends Restaurant", "rating": "4.2", "desc": "North Indian"},
    {"id": 4, "name": "Red Bucket", "rating": "4.0", "desc": "South Indian"}
]

# Updated Menu to include the Biryani and Paneer items we coded earlier
MENUS = {
    "1": [
        {"id": 101, "name": "Special Mutton Biryani", "price": 350, "desc": "Tender mutton chunks with premium basmati rice."},
        {"id": 102, "name": "Paneer Butter Masala", "price": 280, "desc": "Creamy tomato gravy with fresh paneer cubes."}
    ],
    # You can add more items for IDs 2, 3, and 4 here later
}

# 1. PWA Service Worker Route
@app.route('/sw.js')
def serve_sw():
    # This serves sw.js from the 'static' folder so the app is "installable"
    return send_from_directory(os.path.join(app.root_path, 'static'), 'sw.js')

# 2. Home Page (Login & Hotspots)
@app.route('/')
def index():
    return render_template('index.html', stores=STORES)

# 3. Menu Page
@app.route('/menu') # We'll keep it simple to match your window.location.href='/menu'
def menu():
    return render_template('menu.html')

# 4. Checkout Page (Fixes 'Method Not Allowed' error)
@app.route('/checkout', methods=['GET', 'POST'])
def checkout():
    return render_template('checkout.html')

# 5. Order Processing Logic
@app.route('/place_order', methods=['POST'])
def place_order():
    order_data = request.json
    order_id = str(uuid.uuid4())[:8]
    order_data['order_id'] = order_id
    
    # Save order to local JSON file
    try:
        if os.path.exists('data/orders.json'):
            with open('data/orders.json', 'r+') as f:
                try:
                    orders = json.load(f)
                except json.JSONDecodeError:
                    orders = []
                orders.append(order_data)
                f.seek(0)
                json.dump(orders, f)
        else:
            with open('data/orders.json', 'w') as f:
                json.dump([order_data], f)
    except Exception as e:
        print(f"Error saving order: {e}")
        
    return jsonify({"status": "success", "order_id": order_id})

# 6. Success Confirmation Page
@app.route('/success')
def success():
    return render_template('success.html')

# 7. Real-time Drone Tracking Page
@app.route('/tracking')
def tracking():
    return render_template('tracking.html')

if __name__ == '__main__':
    # Set host='0.0.0.0' if you want to test on your phone over Wi-Fi
    app.run(debug=True, host='0.0.0.0', port=5000)