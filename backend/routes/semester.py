from flask import Blueprint, request, jsonify
from database.db import get_db_connection

semester_bp = Blueprint('semester', __name__)

# Register semester, faculties, subjects, rooms, labs
@semester_bp.route('/api/semester/register', methods=['POST'])
def register_semester():
    data = request.json
    semester = data.get('semester')
    faculties = data.get('faculties', [])
    rooms = data.get('rooms', [])
    subjects = data.get('subjects', [])  # [{name, credits}]
    labs = data.get('labs', [])          # [{name, room}]
    if not semester:
        return jsonify({'success': False, 'message': 'Semester is required.'}), 400
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        # Insert faculty (name, subject, type)
        import uuid
        for idx, fac in enumerate(faculties):
            # If email is missing or blank, generate a unique dummy email
            email = fac.get('email', '').strip()
            if not email:
                email = f"auto_{uuid.uuid4().hex[:12]}@dummy.local"
            cursor.execute('INSERT INTO faculty (name, department, college_id, email) VALUES (%s, %s, %s, %s)',
                           (fac['name'], fac['subject'], fac['type'], email))
            fac['__resolved_email'] = email  # Save for later lookup
        # Insert subjects
        for subj in subjects:
            cursor.execute('INSERT INTO subjects (name, semester, credits) VALUES (%s, %s, %s)',
                           (subj['name'], semester, subj['credits']))
        # Insert labs
        for lab in labs:
            cursor.execute('INSERT INTO labs (name, semester, room) VALUES (%s, %s, %s)',
                           (lab['name'], semester, lab['room']))
        # Insert rooms (if not exists)
        for room in rooms:
            cursor.execute('INSERT IGNORE INTO rooms (name) VALUES (%s)', (room['room'],))
        # Map faculties to semester (create faculty_semester table if not exists)
        cursor.execute('CREATE TABLE IF NOT EXISTS faculty_semester (id INT AUTO_INCREMENT PRIMARY KEY, faculty_id INT, semester INT)')
        for fac in faculties:
            # Get faculty id using the resolved email
            email = fac.get('__resolved_email', fac.get('email', ''))
            cursor.execute('SELECT id FROM faculty WHERE email=%s', (email,))
            fac_row = cursor.fetchone()
            # Fetch all remaining results to clear the buffer
            while cursor.nextset():
                pass
            if fac_row:
                fac_id = fac_row[0]
                cursor.execute('INSERT INTO faculty_semester (faculty_id, semester) VALUES (%s, %s)', (fac_id, semester))
        # Map rooms to semester (create room_semester table if not exists)
        cursor.execute('CREATE TABLE IF NOT EXISTS room_semester (id INT AUTO_INCREMENT PRIMARY KEY, room_id INT, semester INT)')
        for room in rooms:
            cursor.execute('SELECT id FROM rooms WHERE name=%s', (room['room'],))
            room_row = cursor.fetchone()
            # Fetch all remaining results to clear the buffer
            while cursor.nextset():
                pass
            if room_row:
                room_id = room_row[0]
                cursor.execute('INSERT INTO room_semester (room_id, semester) VALUES (%s, %s)', (room_id, semester))
        conn.commit()
        return jsonify({'success': True, 'message': 'Semester registered successfully.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# List subjects for a semester
@semester_bp.route('/api/subjects')
def get_subjects():
    semester = request.args.get('semester')
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    if semester:
        cursor.execute('SELECT * FROM subjects WHERE semester=%s', (semester,))
    else:
        cursor.execute('SELECT * FROM subjects')
    subjects = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify({'subjects': subjects})

# List all faculty
@semester_bp.route('/api/faculty')
def get_faculty():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM faculty')
    faculty = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify({'faculty': faculty})

# List all rooms
@semester_bp.route('/api/rooms')
def get_rooms():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT id, name FROM rooms')
    rooms = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify({'rooms': rooms})
