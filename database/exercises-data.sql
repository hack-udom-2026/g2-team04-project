INSERT INTO exercises (name, category, sets, reps, duration_min, calories, done)
SELECT 'บอดี้เวทสควอท (Bodyweight Squat)', 'ต้นขาด้านหน้า, สะโพก, แกนกลางลำตัว', 3, 12, 0, 0, 0
WHERE NOT EXISTS (SELECT 1 FROM exercises WHERE name = 'บอดี้เวทสควอท (Bodyweight Squat)');

INSERT INTO exercises (name, category, sets, reps, duration_min, calories, done)
SELECT 'วิดพื้น (Push-up)', 'หน้าอก, หัวไหล่ด้านหน้า, หลังแขน', 0, 0, 0, 0, 0
WHERE NOT EXISTS (SELECT 1 FROM exercises WHERE name = 'วิดพื้น (Push-up)');

INSERT INTO exercises (name, category, sets, reps, duration_min, calories, done)
SELECT 'แพลงก์ (Forearm Plank)', 'แกนกลางลำตัว, หน้าท้อง, หลังส่วนล่าง', 0, 0, 0, 0, 0
WHERE NOT EXISTS (SELECT 1 FROM exercises WHERE name = 'แพลงก์ (Forearm Plank)');
