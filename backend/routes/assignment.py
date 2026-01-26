from flask import Blueprint, request, jsonify
from database.db import get_db_connection

assignment_bp = Blueprint('assignment', __name__)

# Add assignment
@assignment_bp.route('/api/assignments', methods=['POST'])
def add_assignment():
    data = request.json
    semester = data.get('semester')
    section = data.get('section')
    subject_id = data.get('subject_id')
    faculty_id = data.get('faculty_id')
    room_id = data.get('room_id')
    type = data.get('type', 'Theory')
    if not (semester and section and subject_id and faculty_id and room_id and type):
        return jsonify({'success': False, 'message': 'All fields required.'}), 400
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute('CREATE TABLE IF NOT EXISTS assignments (id INT AUTO_INCREMENT PRIMARY KEY, semester INT, section VARCHAR(20), subject_id INT, faculty_id INT, room_id INT, type VARCHAR(10))')
        cursor.execute('INSERT INTO assignments (semester, section, subject_id, faculty_id, room_id, type) VALUES (%s, %s, %s, %s, %s, %s)',
                       (semester, section, subject_id, faculty_id, room_id, type))
        conn.commit()
        return jsonify({'success': True, 'message': 'Assignment added.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Edit assignment
@assignment_bp.route('/api/assignments/<int:assignment_id>', methods=['PUT'])
def edit_assignment(assignment_id):
    data = request.json
    semester = data.get('semester')
    section = data.get('section')
    subject_id = data.get('subject_id')
    faculty_id = data.get('faculty_id')
    room_id = data.get('room_id')
    type = data.get('type', 'Theory')
    if not (semester and section and subject_id and faculty_id and room_id and type):
        return jsonify({'success': False, 'message': 'All fields required.'}), 400
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute('UPDATE assignments SET semester=%s, section=%s, subject_id=%s, faculty_id=%s, room_id=%s, type=%s WHERE id=%s',
                       (semester, section, subject_id, faculty_id, room_id, type, assignment_id))
        conn.commit()
        return jsonify({'success': True, 'message': 'Assignment updated.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Delete assignment
@assignment_bp.route('/api/assignments/<int:assignment_id>', methods=['DELETE'])
def delete_assignment(assignment_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute('DELETE FROM assignments WHERE id=%s', (assignment_id,))
        conn.commit()
        return jsonify({'success': True, 'message': 'Assignment deleted.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Get assignments
@assignment_bp.route('/api/assignments', methods=['GET'])
def get_assignments():
    semester = request.args.get('semester')
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        query = '''
            SELECT a.id, a.semester, a.section, s.name as subject, f.name as faculty, a.type, r.name as room
            FROM assignments a
            JOIN subjects s ON a.subject_id = s.id
            JOIN faculty f ON a.faculty_id = f.id
            JOIN rooms r ON a.room_id = r.id
        '''
        params = []
        if semester:
            query += ' WHERE a.semester=%s'
            params.append(semester)
        cursor.execute(query, params)
        assignments = cursor.fetchall()
        return jsonify({'assignments': assignments})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()
