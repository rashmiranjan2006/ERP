INSERT INTO constraints (name, type, value, enabled, description) VALUES
('No Faculty Overlap', 'faculty', 'no_overlap', 1, 'Faculty cannot be assigned to two classes at the same time'),
('Max Hours Per Day', 'faculty', 'max_hours=6', 1, 'Faculty can teach a maximum of 6 hours per day'),
('Lab Sessions Together', 'session', 'consecutive=2', 1, 'Labs must be scheduled in 2 consecutive slots'),
('Room Capacity', 'room', 'min_capacity=40', 1, 'Room must fit all students'),
('Lunch Break', 'time', 'block=12:00-13:00', 1, 'No classes during lunch break'),
('No Classes on Friday', 'time', 'block=Friday', 1, 'No classes scheduled on Fridays'),
('Fixed Room for Physics', 'room', 'subject=Physics,room=LabA', 1, 'Physics must be in LabA'),
('Max Consecutive Classes', 'student', 'max_consecutive=3', 1, 'No more than 3 back-to-back classes for students');
