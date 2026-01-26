from flask import Blueprint, render_template

# Create a blueprint for modular routing
bp = Blueprint('main', __name__)

# Home page
@bp.route('/')
def index():
    return render_template('index.html')

# Locations page
@bp.route('/locations')
def locations():
    return render_template('locations.html')

# Pricing page
@bp.route('/pricing')
def pricing():
    return render_template('pricing.html')

# Login page
@bp.route('/login', methods=['GET', 'POST'])
def login():
    # Here you can handle POST login form submission
    return render_template('login.html')

# Signup page
@bp.route('/signup', methods=['GET', 'POST'])
def signup():
    # Handle signup form submission here
    return render_template('signup.html')

# Optional: Dashboard or booking confirmation page
@bp.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

