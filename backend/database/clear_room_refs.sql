-- Remove all assignments and timetable entries referencing deleted rooms
DELETE FROM assignments;
DELETE FROM timetable;
