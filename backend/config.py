# DB & app configuration

import os

DB_HOST = os.getenv('DB_HOST', 'localhost')
DB_USER = os.getenv('DB_USER', 'root')
DB_PASSWORD = os.getenv('DB_PASSWORD', '')
DB_NAME = os.getenv('DB_NAME', 'erp_db')
SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key')
