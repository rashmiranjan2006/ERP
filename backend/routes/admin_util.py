from flask import Blueprint, jsonify
from database.db import get_db_connection

admin_util_bp = Blueprint('admin_util', __name__)

@admin_util_bp.route('/api/admin/clear_rooms', methods=['POST'])
def clear_all_rooms():
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute('DELETE FROM assignments WHERE room_id IN (SELECT id FROM rooms)')
        cursor.execute('DELETE FROM timetable WHERE room_id IN (SELECT id FROM rooms)')
        cursor.execute('DELETE FROM room_semester')
        cursor.execute('DELETE FROM rooms')
        conn.commit()
        return jsonify({'success': True, 'message': 'All rooms and references cleared.'})
    except Exception as e:
        conn.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500
    finally:
        cursor.close()
        conn.close()
