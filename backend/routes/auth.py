# Login / signup APIs

from flask import Blueprint, request, jsonify, session, redirect, url_for
from database.db import get_db_connection
from flask_cors import cross_origin

auth_bp = Blueprint('auth', __name__)

# Student registration
@auth_bp.route('/register/student', methods=['POST'])
def register_student():
	data = request.json
	name = data.get('name')
	email = data.get('email')
	password = data.get('password')
	import traceback
	if not name or not email or not password:
		return jsonify({'message': 'Name, email, and password required'}), 400
	try:
		conn = get_db_connection()
		cursor = conn.cursor()
		cursor.execute("INSERT INTO users (username, email, password, role) VALUES (%s, %s, %s, %s)",
					   (name, email, password, 'student'))
		conn.commit()
		cursor.close()
		conn.close()
		return jsonify({'message': 'Student registered successfully', 'role': 'student'})
	except Exception as e:
		import traceback
		error_message = str(e)
		error_trace = traceback.format_exc()
		print('Registration error:', error_message)
		print(error_trace)
		return jsonify({'message': f'Registration failed: {error_message}', 'trace': error_trace}), 500

# Teacher registration
@auth_bp.route('/register/teacher', methods=['POST'])
def register_teacher():
	data = request.json
	name = data.get('name')
	email = data.get('email')
	password = data.get('password')
	if not name or not email or not password:
		return jsonify({'message': 'Name, email, and password required'}), 400
	try:
		conn = get_db_connection()
		cursor = conn.cursor()
		cursor.execute("INSERT INTO users (username, email, password, role) VALUES (%s, %s, %s, %s)",
					   (name, email, password, 'teacher'))
		conn.commit()
		cursor.close()
		conn.close()
		return jsonify({'message': 'Teacher registered successfully', 'role': 'teacher'})
	except Exception as e:
		return jsonify({'message': f'Error: {str(e)}'}), 500

# Login (all roles)
@auth_bp.route('/login', methods=['POST'])
def login():
	data = request.json
	email = data.get('email')
	password = data.get('password')
	role = data.get('role').lower() if data.get('role') else None
	if not email or not password or not role:
		return jsonify({'message': 'Email, password, and role required'}), 400
	try:
		conn = get_db_connection()
		cursor = conn.cursor(dictionary=True)
		cursor.execute("SELECT * FROM users WHERE email=%s AND password=%s AND role=%s", (email, password, role))
		user = cursor.fetchone()
		cursor.close()
		conn.close()
		if not user:
			return jsonify({'message': 'Invalid credentials or role'}), 401
		return jsonify({'message': 'Login successful', 'role': user['role']})
	except Exception as e:
		return jsonify({'message': f'Error: {str(e)}'}), 500

# Update profile endpoint (admin example)
@auth_bp.route('/api/update_profile', methods=['POST', 'OPTIONS'])
@cross_origin(origins=["http://localhost:5000", "http://127.0.0.1:5000"], supports_credentials=True)
def update_profile():
	if request.method == 'OPTIONS':
		# CORS preflight: return required headers
		response = jsonify({'message': 'CORS preflight OK'})
		response.headers.add('Access-Control-Allow-Origin', request.headers.get('Origin', '*'))
		response.headers.add('Access-Control-Allow-Credentials', 'true')
		response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
		response.headers.add('Access-Control-Allow-Methods', 'POST,OPTIONS')
		return response, 200
	data = request.json
	# For demo: assume admin is logged in, update by email (in real app, use session/user_id)
	email = data.get('email')
	name = data.get('name')
	phone = data.get('phone')
	college_id = data.get('college_id')
	about = data.get('about')
	if not email or not name:
		return jsonify({'message': 'Name and email required'}), 400
	try:
		conn = get_db_connection()
		cursor = conn.cursor()
		cursor.execute("""
			UPDATE users SET name=%s, phone=%s, college_id=%s, about=%s WHERE email=%s
		""", (name, phone, college_id, about, email))
		conn.commit()
		cursor.close()
		conn.close()
		return jsonify({'message': 'Profile updated successfully'})
	except Exception as e:
		return jsonify({'message': 'Error updating profile', 'error': str(e)}), 500
# Update profile endpoint (admin example)
@auth_bp.route('/api/update_profile', methods=['POST'])
def update_profile():
	data = request.json
	# For demo: assume admin is logged in, update by email (in real app, use session/user_id)
	email = data.get('email')
	name = data.get('name')
	phone = data.get('phone')
	college_id = data.get('college_id')
	about = data.get('about')
	if not email or not name:
		return jsonify({'message': 'Name and email required'}), 400
	try:
		conn = get_db_connection()
		cursor = conn.cursor()
		cursor.execute("""
			UPDATE users SET name=%s, phone=%s, college_id=%s, about=%s WHERE email=%s
		""", (name, phone, college_id, about, email))
		conn.commit()
		cursor.close()
		conn.close()
		return jsonify({'message': 'Profile updated successfully'})
	except Exception as e:
		return jsonify({'message': 'Error updating profile', 'error': str(e)}), 500
# Login / signup APIs
from flask import Blueprint, request, jsonify, session, redirect, url_for
from database.db import get_db_connection

auth_bp = Blueprint('auth', __name__)

# Student registration
@auth_bp.route('/register/student', methods=['POST'])
def register_student():
	data = request.json
	# TODO: Add logic to insert student into DB
	return jsonify({'message': 'Student registered successfully'})

# Teacher registration
@auth_bp.route('/register/teacher', methods=['POST'])
def register_teacher():
	data = request.json
	# TODO: Add logic to insert teacher into DB
	return jsonify({'message': 'Teacher registered successfully'})


# Login (all roles)
@auth_bp.route('/login', methods=['POST'])

def login():
	data = request.json
	email = data.get('email')
	password = data.get('password')
	role = data.get('role')
	if not email or not password or not role:
		return jsonify({'message': 'Email, password, and role required'}), 400
	try:
		conn = get_db_connection()
		cursor = conn.cursor(dictionary=True)
		cursor.execute("SELECT * FROM users WHERE email=%s AND password=%s AND role=%s", (email, password, role))
		user = cursor.fetchone()
		cursor.close()
		conn.close()
		if not user:
			return jsonify({'message': 'Invalid credentials or role'}), 401
		return jsonify({'message': 'Login successful', 'role': role})
	except Exception as e:
		return jsonify({'message': f'Error: {str(e)}'}), 500
