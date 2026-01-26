# Script to clear all registration-related data from the database
import mysql.connector
from backend.config import DB_HOST, DB_USER, DB_PASSWORD, DB_NAME

conn = mysql.connector.connect(
    host=DB_HOST,
    user=DB_USER,
    password=DB_PASSWORD,
    database=DB_NAME
)
cursor = conn.cursor()
try:
    # Clear subjects, faculty, rooms, labs, assignments, classes, constraints
    cursor.execute("DELETE FROM subjects")
    cursor.execute("DELETE FROM faculty")
    cursor.execute("DELETE FROM rooms")
    cursor.execute("DELETE FROM labs")
    cursor.execute("DELETE FROM assignments")
    cursor.execute("DELETE FROM classes")
    cursor.execute("DELETE FROM constraints")
    conn.commit()
    print("All registration-related data cleared.")
except Exception as e:
    print("Error:", e)
    conn.rollback()
finally:
    cursor.close()
    conn.close()
