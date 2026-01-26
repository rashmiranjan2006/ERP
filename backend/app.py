# --- Global CORS preflight handler ---


from flask import Flask, send_from_directory, send_file, make_response, request
from config import SECRET_KEY
from flask_cors import CORS

app = Flask(__name__)
app.config['SECRET_KEY'] = SECRET_KEY
# Apply CORS to all endpoints for both localhost and 127.0.0.1
CORS(app, origins=["http://localhost:5000", "http://127.0.0.1:5000"], supports_credentials=True)

# --- Global CORS preflight handler (must be after app is defined) ---
@app.before_request
def handle_options_requests():
    if request.method == 'OPTIONS':
        response = make_response()
        response.headers['Access-Control-Allow-Origin'] = request.headers.get('Origin', '*')
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        response.headers['Access-Control-Allow-Headers'] = request.headers.get('Access-Control-Request-Headers', 'Content-Type,Authorization')
        response.headers['Access-Control-Allow-Methods'] = request.headers.get('Access-Control-Request-Method', 'GET,POST,PUT,DELETE,OPTIONS')
        return response, 200

# --- Ensure CORS headers on all responses ---
@app.after_request
def add_cors_headers(response):
    origin = request.headers.get('Origin')
    if origin in ["http://localhost:5000", "http://127.0.0.1:5000"]:
        response.headers['Access-Control-Allow-Origin'] = origin
        response.headers['Access-Control-Allow-Credentials'] = 'true'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
        response.headers['Access-Control-Allow-Methods'] = 'GET,POST,PUT,DELETE,OPTIONS'
    return response

# Main Python entry point
import os
from flask import Flask, send_from_directory, send_file

from config import SECRET_KEY
from flask_cors import CORS



app = Flask(__name__)
app.config['SECRET_KEY'] = SECRET_KEY
# Apply CORS to all endpoints for both localhost and 127.0.0.1
CORS(app, origins=["http://localhost:5000", "http://127.0.0.1:5000"], supports_credentials=True)

# Import and register blueprints
from routes import auth_bp, user_bp, admin_bp
from routes.semester import semester_bp
from routes.assignment import assignment_bp
from routes.admin_util import admin_util_bp
app.register_blueprint(auth_bp, url_prefix='')  # Ensure /api/update_profile is at root
app.register_blueprint(user_bp)
app.register_blueprint(admin_bp)
app.register_blueprint(semester_bp)
app.register_blueprint(assignment_bp)
app.register_blueprint(admin_util_bp)

# Serve CSS files from frontend/css
@app.route('/css/<path:filename>')
def serve_css(filename):
    css_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'css')
    return send_from_directory(css_path, filename)

# Serve JS files from frontend/js
@app.route('/js/<path:filename>')
def serve_js(filename):
    js_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'js')
    return send_from_directory(js_path, filename)


# Serve the frontend login.html at /login.html
@app.route('/login.html')
def serve_login():
    frontend_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'login.html')
    return send_file(frontend_path)

# Serve dashboard HTML files from /frontend/dashboards
@app.route('/dashboards/<path:filename>')
def serve_dashboard(filename):
    dashboards_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'dashboards')
    return send_from_directory(dashboards_path, filename)

# Serve the frontend index.html at root
@app.route('/')
def serve_index():
    frontend_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'index.html')
    return send_file(frontend_path)

# Favicon route (must be after app is defined)
@app.route('/favicon.ico')
def favicon():
    return send_from_directory('static', 'favicon.ico', mimetype='image/vnd.microsoft.icon')

def create_default_admin():
    from database.db import get_db_connection
    import mysql.connector
    admin_email = "institute.park@nist.edu"
    admin_username = "admin"
    admin_password = "NISTNIST"  # Updated default password
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT id FROM users WHERE email=%s", (admin_email,))
        if not cursor.fetchone():
            cursor.execute(
                "INSERT INTO users (username, password, email, role) VALUES (%s, %s, %s, %s)",
                (admin_username, admin_password, admin_email, 'admin')
            )
            conn.commit()
        cursor.close()
        conn.close()
    except mysql.connector.Error as err:
        print(f"[Admin Setup] Error: {err}")

if __name__ == "__main__":
    create_default_admin()
    app.run(debug=True)
