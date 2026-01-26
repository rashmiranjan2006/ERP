# Admin APIs
from flask import Blueprint, jsonify
from database.db import get_db_connection

admin_bp = Blueprint('admin', __name__)

# Real-time dashboard stats endpoint
@admin_bp.route('/api/dashboard_stats', methods=['GET'])
def dashboard_stats():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    # Classes per semester
    cursor.execute('SELECT semester, COUNT(*) as total FROM subjects GROUP BY semester')
    classes_per_sem = cursor.fetchall()
    # Faculty per semester (using faculty_semester mapping if exists)
    try:
        cursor.execute('SELECT semester, COUNT(DISTINCT faculty_id) as total FROM faculty_semester GROUP BY semester')
        faculty_per_sem = cursor.fetchall()
    except Exception:
        faculty_per_sem = []
    # Rooms/labs (count from rooms table, fallback to 0)
    try:
        cursor.execute('SELECT COUNT(*) as total FROM rooms')
        total_rooms = cursor.fetchone()['total']
    except Exception:
        total_rooms = 0
    # Conflicts resolved (example: count from conflicts_resolved table, fallback to 0)
    try:
        cursor.execute('SELECT COUNT(*) as total FROM conflicts_resolved')
        total_conflicts = cursor.fetchone()['total']
    except Exception:
        total_conflicts = 0
    cursor.close()
    conn.close()
    return jsonify({
        'classes_per_sem': classes_per_sem,
        'faculty_per_sem': faculty_per_sem,
        'total_rooms': total_rooms,
        'total_conflicts': total_conflicts
    })


# TODO: Add admin-specific endpoints

# --- Constraints CRUD API ---

# TODO: Add admin-specific endpoints

# --- Constraints CRUD API ---
from flask import request

# Get all constraints
@admin_bp.route('/api/constraints', methods=['GET'])
def get_constraints():
    semester = request.args.get('semester')
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    if semester:
        cursor.execute('SELECT * FROM constraints WHERE semester=%s', (semester,))
    else:
        cursor.execute('SELECT * FROM constraints')
    constraints = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify({'constraints': constraints})

# Add a new constraint
@admin_bp.route('/api/constraints', methods=['POST'])
def add_constraint():
    data = request.json
    semester = data.get('semester')
    name = data.get('name')
    type_ = data.get('type')
    value = data.get('value')
    enabled = data.get('enabled', True)
    description = data.get('description', '')
    if not semester or not name or not type_:
        return jsonify({'success': False, 'message': 'Semester, name, and type are required.'}), 400
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO constraints (semester, name, type, value, enabled, description) VALUES (%s, %s, %s, %s, %s, %s)',
                   (semester, name, type_, value, enabled, description))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'message': 'Constraint added.'})
# Add Faculty API
@admin_bp.route('/api/faculty', methods=['POST'])
def add_faculty():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    college_id = data.get('college_id')
    department = data.get('department')
    if not name or not email or not college_id or not department:
        return jsonify({'success': False, 'message': 'All fields are required.'}), 400
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute('INSERT INTO faculty (name, email, college_id, department) VALUES (%s, %s, %s, %s)',
                       (name, email, college_id, department))
        conn.commit()
        return jsonify({'success': True, 'message': 'Faculty added.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

# Edit a constraint
@admin_bp.route('/api/constraints/<int:constraint_id>', methods=['PUT'])
def edit_constraint(constraint_id):
    data = request.json
    name = data.get('name')
    type_ = data.get('type')
    value = data.get('value')
    enabled = data.get('enabled', True)
    description = data.get('description', '')
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('UPDATE constraints SET name=%s, type=%s, value=%s, enabled=%s, description=%s WHERE id=%s',
                   (name, type_, value, enabled, description, constraint_id))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'message': 'Constraint updated.'})

# Delete a constraint
@admin_bp.route('/api/constraints/<int:constraint_id>', methods=['DELETE'])
def delete_constraint(constraint_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM constraints WHERE id=%s', (constraint_id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'message': 'Constraint deleted.'})

# Timetable generation endpoint using Google OR-Tools
from flask import request
from ortools.sat.python import cp_model
import datetime

@admin_bp.route('/api/generate_timetable', methods=['POST'])
def generate_timetable():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        # Fetch classes
        cursor.execute('SELECT * FROM classes')
        classes = cursor.fetchall()
        # Fetch faculty
        cursor.execute('SELECT u.id, u.username, f.availability, f.max_hours_per_day FROM users u JOIN faculty_details f ON u.id = f.user_id WHERE u.role = "teacher"')
        faculty = cursor.fetchall()
        # Fetch rooms
        cursor.execute('SELECT * FROM rooms')
        rooms = cursor.fetchall()
        # Fetch constraints
        cursor.execute('SELECT * FROM constraints WHERE enabled=1')
        constraints = cursor.fetchall()

        # Basic checks
        if not classes or not faculty or not rooms:
            return jsonify({'success': False, 'message': 'Insufficient data (classes, faculty, or rooms missing)'}), 400

        # Timetable parameters
        days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
        periods_per_day = 6

        # OR-Tools model
        model = cp_model.CpModel()
        timetable = {}
        assignment_vars = {}

        # Create variables: (class, day, period) -> (faculty, room)
        for c in classes:
            for d in days:
                for p in range(periods_per_day):
                    for f in faculty:
                        for r in rooms:
                            var = model.NewBoolVar(f"c{c['id']}_d{d}_p{p}_f{f['id']}_r{r['id']}")
                            assignment_vars[(c['id'], d, p, f['id'], r['id'])] = var

        # Constraint: Each class gets exactly one slot per day
        for c in classes:
            for d in days:
                model.AddExactlyOne([
                    assignment_vars[(c['id'], d, p, f['id'], r['id'])]
                    for p in range(periods_per_day)
                    for f in faculty
                    for r in rooms
                ])

        # Constraint: No faculty or room overlap
        for d in days:
            for p in range(periods_per_day):
                for f in faculty:
                    model.AddAtMostOne([
                        assignment_vars[(c['id'], d, p, f['id'], r['id'])]
                        for c in classes
                        for r in rooms
                    ])
                for r in rooms:
                    model.AddAtMostOne([
                        assignment_vars[(c['id'], d, p, f['id'], r['id'])]
                        for c in classes
                        for f in faculty
                    ])

        # TODO: Add more constraints from the constraints table as needed

        # Solve
        solver = cp_model.CpSolver()
        status = solver.Solve(model)

        if status not in [cp_model.OPTIMAL, cp_model.FEASIBLE]:
            return jsonify({'success': False, 'message': 'No feasible timetable found. Please adjust constraints.'}), 400

        # Save timetable to DB (clear previous)
        cursor.execute('DELETE FROM timetable')
        for c in classes:
            for d in days:
                for p in range(periods_per_day):
                    for f in faculty:
                        for r in rooms:
                            key = (c['id'], d, p, f['id'], r['id'])
                            if solver.BooleanValue(assignment_vars[key]):
                                start_time = (datetime.datetime(2000,1,1,8,0,0) + datetime.timedelta(minutes=50*p)).time()
                                end_time = (datetime.datetime(2000,1,1,8,0,0) + datetime.timedelta(minutes=50*(p+1))).time()
                                cursor.execute(
                                    'INSERT INTO timetable (class_id, faculty_id, room_id, day_of_week, start_time, end_time) VALUES (%s, %s, %s, %s, %s, %s)',
                                    (c['id'], f['id'], r['id'], d, start_time, end_time)
                                )
        conn.commit()
        return jsonify({'success': True, 'message': 'Timetable generated successfully.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': f'Error: {str(e)}'}), 500
    finally:
        cursor.close()
        conn.close()
