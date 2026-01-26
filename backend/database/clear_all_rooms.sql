-- Clear all rooms and related references
DELETE FROM assignments WHERE room_id IN (SELECT id FROM rooms);
DELETE FROM timetable WHERE room_id IN (SELECT id FROM rooms);
DELETE FROM room_semester;
DELETE FROM rooms;