# Python script to add 'section' column to assignments table if not exists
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
    cursor.execute("SHOW COLUMNS FROM assignments LIKE 'section'")
    result = cursor.fetchone()
    if not result:
        cursor.execute("ALTER TABLE assignments ADD COLUMN section VARCHAR(20) NOT NULL AFTER semester;")
        print("Column 'section' added to assignments table.")
    else:
        print("Column 'section' already exists in assignments table.")
    conn.commit()
except Exception as e:
    print("Error:", e)
    conn.rollback()
finally:
    cursor.close()
    conn.close()
