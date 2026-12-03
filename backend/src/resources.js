export const resources={
 patients:{table:'patients',roles:['Administrator','Doctor','Nurse','Receptionist'],fields:['first_name','last_name','email','phone','date_of_birth','gender','address','insurance_provider','status'],search:['first_name','last_name','email']},
 doctors:{table:'doctors',roles:['Administrator','Doctor','Nurse','Receptionist'],fields:['first_name','last_name','email','specialty','phone','active'],search:['first_name','last_name','specialty']},
 appointments:{table:'appointments',roles:['Administrator','Doctor','Nurse','Receptionist'],fields:['patient_id','doctor_id','starts_at','ends_at','status','reason','notes'],search:['status','reason']},
 clinical_records:{table:'clinical_records',roles:['Administrator','Doctor','Nurse'],fields:['patient_id','doctor_id','record_type','diagnosis','treatment','medication','allergies','notes'],search:['record_type','diagnosis']},
 medications:{table:'medications',roles:['Administrator','Pharmacist','Doctor'],fields:['name','sku','description','stock_quantity','reorder_level','unit_price'],search:['name','sku']},
 prescriptions:{table:'prescriptions',roles:['Administrator','Doctor','Pharmacist'],fields:['patient_id','doctor_id','medication_id','dosage','instructions','status'],search:['status','dosage']},
 lab_tests:{table:'lab_tests',roles:['Administrator','Doctor','Laboratory Technician','Nurse'],fields:['patient_id','ordered_by','test_name','status','result','ordered_at','completed_at'],search:['test_name','status']},
 invoices:{table:'invoices',roles:['Administrator','Receptionist'],fields:['patient_id','invoice_number','amount','currency','status','due_date','paid_at','insurance_provider'],search:['invoice_number','status']},
 payments:{table:'payments',roles:['Administrator','Receptionist'],fields:['invoice_id','amount','method','reference','paid_at'],search:['method','reference']},
 users:{table:'users',roles:['Administrator'],fields:['email','full_name','role','active'],search:['email','full_name','role']}
};
