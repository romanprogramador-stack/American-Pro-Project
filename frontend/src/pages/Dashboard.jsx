import {useEffect,useMemo,useState} from 'react';
import {Alert,Box,Button,Card,CardContent,Chip,Divider,Grid,IconButton,Stack,TextField,Typography} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import MedicationIcon from '@mui/icons-material/Medication';

const KEY='medicore_gestion_local_v4';
const patientFields=[
 ['nombre','Full name','Nombre completo','e.g. Alex Smith · Ej.: Alex García'],
 ['fechaNacimiento','Date of birth','Fecha de nacimiento','e.g. 12/04/1990 · Ej.: 12/04/1990','date'],
 ['documento','ID document','DNI / NIE / Pasaporte','e.g. 12345678X · Ej.: 12345678X'],
 ['phone','Phone number','Teléfono','e.g. 600 000 000 · Ej.: 600 000 000'],
 ['father','Parent / guardian','Padre / tutor','e.g. Mouad · Ej.: Mouad'],
 ['email','Email address','Correo electrónico','e.g. name@email.com · Ej.: nombre@email.com'],
 ['direccion','Address','Dirección','e.g. Main Street 10 · Ej.: Calle Mayor 10'],
 ['alergias','Allergies','Alergias','e.g. No known allergies · Ej.: Sin alergias conocidas','area'],
 ['antecedentes','Medical history','Antecedentes médicos','e.g. Previous conditions · Ej.: Enfermedades previas','area']
];
const fichaFields=[
 ['fecha','Visit date','Fecha de consulta','e.g. 03/12/2026 · Ej.: 03/12/2026','date'],
 ['doctor','Doctor','Médico responsable','e.g. Roman · Ej.: Roman'],
 ['motivo','Reason for visit','Motivo de consulta','e.g. Headache · Ej.: Dolor de cabeza','area'],
 ['symptoms','Symptoms','Síntomas','e.g. Fever, cough · Ej.: Fiebre, tos','area'],
 ['examination','Examination','Exploración','e.g. General check-up · Ej.: Exploración general','area'],
 ['diagnosis','Diagnosis','Diagnóstico','e.g. Example diagnosis · Ej.: Diagnóstico de ejemplo','area'],
 ['treatment','Treatment / plan','Tratamiento / plan','e.g. Follow-up appointment · Ej.: Cita de seguimiento','area'],
 ['notes','Additional notes','Observaciones','e.g. Review in one week · Ej.: Revisar en una semana','area']
];
const medicineList=[
 {name:'Paracetamol (demo)',example:'Example only · Ejemplo ficticio'},
 {name:'Ibuprofen (demo)',example:'Example only · Ejemplo ficticio'},
 {name:'Amoxicillin (demo)',example:'Example only · Ejemplo ficticio'},
 {name:'Cetirizine (demo)',example:'Example only · Ejemplo ficticio'},
 {name:'Salbutamol (demo)',example:'Example only · Ejemplo ficticio'}
];
const emptyPatient=()=>({nombre:'',fechaNacimiento:'',documento:'',phone:'',email:'',direccion:'',alergias:'',antecedentes:''});
const emptyFicha=()=>({fecha:new Date().toISOString().slice(0,10),doctor:'Roman',motivo:'',symptoms:'',examination:'',diagnosis:'',treatment:'',notes:'',medicamentos:[]});
function load(){try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&typeof x==='object')return {...{patients:[],fichas:[]},...x};}catch{}return {patients:[{id:'PAT-DEMO-ALEIX',nombre:'Aleix',father:'Mouad',fechaNacimiento:'',documento:'',phone:'',email:'',direccion:'',alergias:'',antecedentes:''}],fichas:[]};}
function Field({field,value,onChange}){const [key,label,translation,example,type]=field;return <Grid item xs={12} sm={type==='area'?12:6}><TextField fullWidth label={<span>{label} <small style={{color:'#718096'}}>· {translation}</small></span>} helperText={example} type={type==='date'?'date':'text'} multiline={type==='area'} minRows={type==='area'?2:undefined} InputLabelProps={type==='date'?{shrink:true}:undefined} value={value??''} onChange={e=>onChange(key,e.target.value)}/></Grid>}
export default function Dashboard(){
 const [db,setDb]=useState(load),[view,setView]=useState('patients'),[patient,setPatient]=useState(null),[patientForm,setPatientForm]=useState(emptyPatient()),[patientEdit,setPatientEdit]=useState(''),[ficha,setFicha]=useState(emptyFicha()),[fichaEdit,setFichaEdit]=useState(''),[patientSearch,setPatientSearch]=useState(''),[medicineSearch,setMedicineSearch]=useState('');
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(db));},[db]);
 const patients=useMemo(()=>db.patients.filter(p=>(p.nombre+' '+p.documento).toLowerCase().includes(patientSearch.toLowerCase())),[db.patients,patientSearch]);
 const patientFichas=db.fichas.filter(f=>f.patientId===patient?.id);
 const savePatient=()=>{if(!patientForm.nombre.trim()){alert('Enter the patient name · Escribe el nombre del paciente');return;}const id=patientEdit||'PAT-'+Date.now();const item={...patientForm,id};setDb(d=>({...d,patients:patientEdit?d.patients.map(p=>p.id===id?item:p):[item,...d.patients]}));setPatient(item);setView('detail');};
 const editPatient=()=>{setPatientForm({...emptyPatient(),...patient});setPatientEdit(patient.id);setView('newPatient');};
 const saveFicha=()=>{const id=fichaEdit||'REC-'+Date.now();const item={...ficha,id,patientId:patient.id};setDb(d=>({...d,fichas:fichaEdit?d.fichas.map(f=>f.id===id?item:f):[item,...d.fichas]}));setFichaEdit('');setView('detail');};
 const addMedicine=name=>setFicha(f=>({...f,medicamentos:[...f.medicamentos,{id:'M-'+Date.now(),name,dose:'',duration:''}]}));
 const updateMedicine=(id,key,value)=>setFicha(f=>({...f,medicamentos:f.medicamentos.map(m=>m.id===id?{...m,[key]:value}:m)}));
 const deletePatient=()=>{if(confirm('Delete this demo patient and records? · ¿Eliminar este paciente y sus fichas?')){setDb(d=>({...d,patients:d.patients.filter(p=>p.id!==patient.id),fichas:d.fichas.filter(f=>f.patientId!==patient.id)}));setPatient(null);setView('patients');}};
 const editFicha=f=>{setFicha({...emptyFicha(),...f});setFichaEdit(f.id);setView('newRecord');};
 const newFicha=()=>{setFicha(emptyFicha());setFichaEdit('');setMedicineSearch('');setView('newRecord');};
 return <Box sx={{maxWidth:1000,mx:'auto',pb:4}}>
  <Box className="no-print" sx={{display:'flex',justifyContent:'space-between',alignItems:'center',mb:2}}><Box><Typography variant="h4" fontWeight={800} color="#123c5a">MEDICORE</Typography><Typography color="text.secondary">Patient records · Fichas de pacientes</Typography></Box><Chip label="Saved in this browser · Guardado aquí" color="success" variant="outlined"/></Box>
  <Alert className="no-print" severity="warning" sx={{mb:2}}>Demo only: use fictional data. Not an official medical record · Solo demostración: usa datos ficticios. No es una historia clínica oficial.</Alert>
  {view==='patients'&&<Stack className="no-print" spacing={2}><Stack direction="row" justifyContent="space-between"><Typography variant="h5">Patients <small>· Pacientes</small></Typography><Button variant="contained" startIcon={<AddIcon/>} onClick={()=>{setPatientForm(emptyPatient());setPatientEdit('');setView('newPatient');}}>Add patient · Añadir paciente</Button></Stack><TextField fullWidth placeholder="Search patients · Buscar pacientes" value={patientSearch} onChange={e=>setPatientSearch(e.target.value)} InputProps={{startAdornment:<SearchIcon sx={{mr:1}}/>}}/>{patients.length===0?<Alert severity="info">No patients yet · Todavía no hay pacientes.</Alert>:patients.map(p=><Card key={p.id}><CardContent sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><Box><Typography fontWeight={700}>{p.nombre}</Typography><Typography variant="body2" color="text.secondary">{p.documento||'No ID'} · {p.phone||'No phone'}</Typography></Box><Button variant="outlined" onClick={()=>{setPatient(p);setView('detail');}}>Open · Abrir</Button></CardContent></Card>)}</Stack>}
  {view==='newPatient'&&<Card className="no-print"><CardContent><Button startIcon={<ArrowBackIcon/>} onClick={()=>setView(patient?'detail':'patients')}>Back · Volver</Button><Typography variant="h5" sx={{my:2}}>{patientEdit?'Edit patient · Editar paciente':'New patient · Nuevo paciente'}</Typography><Grid container spacing={2}>{patientFields.map(field=><Field key={field[0]} field={field} value={patientForm[field[0]]} onChange={(k,v)=>setPatientForm(p=>({...p,[k]:v}))}/>)}</Grid><Button sx={{mt:3}} variant="contained" startIcon={<SaveIcon/>} onClick={savePatient}>Save patient · Guardar paciente</Button></CardContent></Card>}
  {view==='detail'&&patient&&<Stack spacing={2}><Stack direction="row" justifyContent="space-between" className="no-print"><Button startIcon={<ArrowBackIcon/>} onClick={()=>setView('patients')}>Patients · Pacientes</Button><Stack direction="row"><Button onClick={editPatient}>Edit · Editar</Button><Button color="error" onClick={deletePatient}>Delete · Eliminar</Button></Stack></Stack><Card><CardContent><Typography variant="h5" fontWeight={800}>{patient.nombre}</Typography><Typography color="text.secondary">{patient.documento} · {patient.phone}</Typography><Divider sx={{my:2}}/><Grid container spacing={2}>{[['Date of birth · Nacimiento',patient.fechaNacimiento],['Parent / guardian · Padre / tutor',patient.father],['Email · Correo',patient.email],['Address · Dirección',patient.direccion],['Allergies · Alergias',patient.alergias],['Medical history · Antecedentes',patient.antecedentes]].map(([label,value])=><Grid item xs={12} sm={6} key={label}><Typography variant="caption" color="text.secondary">{label}</Typography><Typography>{value||'Not entered · Sin indicar'}</Typography></Grid>)}</Grid></CardContent></Card><Stack direction="row" justifyContent="space-between" alignItems="center"><Typography variant="h5">Clinical records <small>· Fichas clínicas</small></Typography><Button variant="contained" startIcon={<AddIcon/>} onClick={newFicha}>Create record · Crear ficha</Button></Stack>{patientFichas.length===0?<Alert severity="info">No records yet · Todavía no hay fichas.</Alert>:patientFichas.map(f=><Card key={f.id}><CardContent sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><Box><Typography fontWeight={700}>{f.fecha} · {f.motivo||'Visit · Consulta'}</Typography><Typography variant="body2" color="text.secondary">{f.diagnosis||'No diagnosis · Sin diagnóstico'} · {f.medicamentos.length} medicines · medicamentos</Typography></Box><Stack direction="row"><IconButton onClick={()=>editFicha(f)}><EditIcon/></IconButton><IconButton color="error" onClick={()=>setDb(d=>({...d,fichas:d.fichas.filter(x=>x.id!==f.id)}))}><DeleteOutlineIcon/></IconButton></Stack></CardContent></Card>)}</Stack>}
  {view==='newRecord'&&patient&&<Card id="print-area"><CardContent sx={{p:{xs:2,md:3}}}><Box className="no-print"><Button startIcon={<ArrowBackIcon/>} onClick={()=>setView('detail')}>Back · Volver</Button></Box><Typography variant="h5" fontWeight={800} sx={{mt:1}}>Clinical record <small>· Ficha clínica</small></Typography><Typography color="text.secondary">{patient.nombre} · {patient.documento}</Typography>{fichaFields.map(field=><Box key={field[0]} sx={{my:2}}><Grid container spacing={1}><Field field={field} value={ficha[field[0]]} onChange={(k,v)=>setFicha(f=>({...f,[k]:v}))}/></Grid></Box>)}<Divider sx={{my:2}}/><Typography variant="h6">Medicines <small>· Medicamentos</small></Typography><Typography variant="caption" color="text.secondary">Demo catalogue only, not prescribing advice · Catálogo ficticio, no es una recomendación médica.</Typography><TextField fullWidth sx={{mt:1}} label="Search medicine · Buscar medicamento" helperText="e.g. Para… · Ej.: Para…" value={medicineSearch} onChange={e=>setMedicineSearch(e.target.value)}/><Stack direction="row" flexWrap="wrap" gap={1} sx={{my:1}}>{medicineList.filter(m=>m.name.toLowerCase().includes(medicineSearch.toLowerCase())).map(m=><Button key={m.name} size="small" variant="outlined" startIcon={<MedicationIcon/>} onClick={()=>addMedicine(m.name)}>{m.name}</Button>)}</Stack>{ficha.medicamentos.map(m=><Card variant="outlined" key={m.id} sx={{my:1}}><CardContent><Stack direction="row" justifyContent="space-between"><Typography fontWeight={700}>{m.name}</Typography><IconButton color="error" onClick={()=>setFicha(f=>({...f,medicamentos:f.medicamentos.filter(x=>x.id!==m.id)}))}><DeleteOutlineIcon/></IconButton></Stack><Grid container spacing={1}><Grid item xs={12} sm={6}><TextField fullWidth label="Dose · Pauta" helperText="e.g. As prescribed · Ej.: Según indicación profesional" value={m.dose} onChange={e=>updateMedicine(m.id,'dose',e.target.value)}/></Grid><Grid item xs={12} sm={6}><TextField fullWidth label="Duration · Duración" helperText="e.g. 5 days · Ej.: 5 días (solo ejemplo)" value={m.duration} onChange={e=>updateMedicine(m.id,'duration',e.target.value)}/></Grid></Grid></CardContent></Card>)}<Stack className="no-print" direction="row" justifyContent="flex-end" spacing={1} sx={{mt:3}}><Button variant="outlined" startIcon={<PrintIcon/>} onClick={()=>window.print()}>Download PDF · Descargar PDF</Button><Button variant="contained" startIcon={<SaveIcon/>} onClick={saveFicha}>Save · Guardar</Button></Stack></CardContent></Card>}
  <style>{'@media print {.no-print{display:none!important} body{background:white!important} #print-area{box-shadow:none!important;border:0!important} @page{size:A4;margin:12mm}}'}</style>
 </Box>;
}