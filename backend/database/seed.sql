-- DEMO ONLY: all people and records below are fictional.
-- Shared demonstration account. The role is chosen after password verification.
INSERT INTO users(email,full_name,password_hash,role,active) VALUES
('demo@medicore.demo','MEDICORE Demo User',crypt('hola',gen_salt('bf')),'Administrator',true)
ON CONFLICT(email) DO UPDATE SET full_name=EXCLUDED.full_name,password_hash=EXCLUDED.password_hash,role=EXCLUDED.role,active=true;

INSERT INTO users(email,full_name,password_hash,role) VALUES
('admin@medicore.demo','System Administrator',crypt('ChangeMe123!',gen_salt('bf')),'Administrator'),
('doctor@medicore.demo','Dr. Jordan Lee',crypt('ChangeMe123!',gen_salt('bf')),'Doctor'),
('nurse@medicore.demo','Taylor Morgan',crypt('ChangeMe123!',gen_salt('bf')),'Nurse'),
('reception@medicore.demo','Casey Brooks',crypt('ChangeMe123!',gen_salt('bf')),'Receptionist'),
('pharmacy@medicore.demo','Avery Kim',crypt('ChangeMe123!',gen_salt('bf')),'Pharmacist'),
('lab@medicore.demo','Riley Chen',crypt('ChangeMe123!',gen_salt('bf')),'Laboratory Technician')
ON CONFLICT(email) DO NOTHING;
INSERT INTO doctors(first_name,last_name,email,specialty,phone) VALUES
('Jordan','Lee','jordan.lee@medicore.demo','Cardiology','555-0101'),
('Morgan','Patel','morgan.patel@medicore.demo','Pediatrics','555-0102'),
('Alex','Rivera','alex.rivera@medicore.demo','Internal Medicine','555-0103')
ON CONFLICT(email) DO NOTHING;
INSERT INTO patients(first_name,last_name,email,phone,date_of_birth,gender,insurance_provider)
SELECT v.first_name,v.last_name,v.email,v.phone,v.dob::date,v.gender,v.insurance
FROM (VALUES
 ('Sam','Taylor','sam.taylor@example.test','555-1001','1985-04-12','Prefer not to say','Demo Health'),
 ('Jamie','Parker','jamie.parker@example.test','555-1002','1992-09-23','Prefer not to say','Sample Insurance'),
 ('Robin','Carter','robin.carter@example.test','555-1003','1978-01-08','Prefer not to say','Demo Health'),
 ('Drew','Bennett','drew.bennett@example.test','555-1004','2001-06-30','Prefer not to say','Sample Insurance')
) AS v(first_name,last_name,email,phone,dob,gender,insurance)
WHERE NOT EXISTS (SELECT 1 FROM patients p WHERE p.email=v.email);
INSERT INTO appointments(patient_id,doctor_id,starts_at,ends_at,status,reason)
SELECT p.id,d.id,now()+interval '1 day',now()+interval '1 day 30 minutes','Scheduled','Routine consultation'
FROM patients p CROSS JOIN doctors d
WHERE p.email='sam.taylor@example.test' AND d.email='jordan.lee@medicore.demo'
AND NOT EXISTS(SELECT 1 FROM appointments);
INSERT INTO medications(name,sku,description,stock_quantity,reorder_level,unit_price) VALUES
('Demo Medication A','MED-001','Synthetic catalogue item',120,20,12.50),('Demo Medication B','MED-002','Synthetic catalogue item',8,15,8.75)
ON CONFLICT(sku) DO NOTHING;
INSERT INTO lab_tests(patient_id,test_name,status)
SELECT p.id,'Demo Complete Blood Count','Pending' FROM patients p
WHERE p.email='jamie.parker@example.test' AND NOT EXISTS(SELECT 1 FROM lab_tests);
INSERT INTO invoices(patient_id,invoice_number,amount,currency,status,due_date)
SELECT id,'DEMO-INV-1001',250.00,'USD','Pending',CURRENT_DATE+14
FROM patients WHERE email='sam.taylor@example.test'
ON CONFLICT(invoice_number) DO NOTHING;
