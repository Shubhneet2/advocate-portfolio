# ============================================================
# app.py – Advocate Sukhwinder Khurana Portfolio Website
# Flask backend – routes for every page
# ============================================================

from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# ── Welcome / Landing Page ───────────────────────────────────
@app.route('/')
def welcome():
    return render_template('welcome.html')

# ── Dashboard (Home) ─────────────────────────────────────────
@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

# ── About Page ───────────────────────────────────────────────
@app.route('/about')
def about():
    return render_template('about.html')

# ── Services Page ────────────────────────────────────────────
@app.route('/services')
def services():
    return render_template('services.html')

# ── Blog Page ────────────────────────────────────────────────
@app.route('/blog')
def blog():
    return render_template('blog.html')

# ── Contact Page ─────────────────────────────────────────────
@app.route('/contact')
def contact():
    return render_template('contact.html')

# ── Contact Form Submission (AJAX) ───────────────────────────
@app.route('/submit-contact', methods=['POST'])
def submit_contact():
    data = request.get_json()
    # In production: send email / save to DB here
    print(f"New enquiry from: {data.get('name')} | {data.get('phone')}")
    return jsonify({'status': 'success', 'message': 'Message received!'})

# ── Run ──────────────────────────────────────────────────────
if __name__ == '__main__':
    app.run(debug=True)
