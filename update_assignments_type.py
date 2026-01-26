import mysql.connector

conn = mysql.connector.connect(user='root', password='Kanha@2006', database='erp_db')
cursor = conn.cursor()
cursor.execute("UPDATE assignments SET type = 'Theory' WHERE type IS NULL OR type = ''")
conn.commit()
cursor.close()
conn.close()
print('Old assignments updated with type.')
