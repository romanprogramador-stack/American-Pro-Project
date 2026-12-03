import {useEffect,useMemo,useState} from 'react';
import {Alert,Box,Button,Card,CardContent,Chip,Divider,Grid,IconButton,MenuItem,Stack,TextField,Typography} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';

const KEY='medicore_fichas_clinicas_es_v1';
const empty={
 numero:'',fecha:new Date().toISOString().slice(0,10),centro:'',profesional:'',especialidad:'',
 nombre:'',apellidos:'',documento:'',fechaNacimiento:'',sexo:'',telefono:'',email:'',direccion:'',localidad:'',codigoPostal:'',provincia:'',pais:'España',cip:'',aseguradora:'',
 contactoEmergencia:'',telefonoEmergencia:'',motivoConsulta:'',historiaActual:'',antecedentesPersonales:'',antecedentesFamiliares:'',alergias:'',medicacionHabitual:'',vacunacion:'',habitos:'',
 constantes:'',exploracion:'',pruebas:'',diagnostico:'',cie10:'',tratamiento:'',prescripciones:'',recomendaciones:'',seguimiento:'',derivacion:'',consentimiento:'',observaciones:'',estado:'Abierta'
};
const groups=[
 {title:'Identificación y centro',fields:[['numero','N.º de historia / referencia'],['fecha','Fecha de apertura','date'],['centro','Centro sanitario'],['profesional','Profesional responsable'],['especialidad','Especialidad']]},
 {title:'Datos personales',fields:[['nombre','Nombre'],['apellidos','Apellidos'],['documento','DNI / NIE / Pasaporte'],['fechaNacimiento','Fecha de nacimiento','date'],['sexo','Sexo'],['telefono','Teléfono'],['email','Correo electrónico'],['direccion','Dirección'],['localidad','Localidad'],['codigoPostal','Código postal'],['provincia','Provincia'],['pais','País'],['cip','N.º tarjeta sanitaria / CIP'],['aseguradora','Mutua / aseguradora']]},
 {title:'Contacto y consulta',fields:[['contactoEmergencia','Contacto de emergencia'],['telefonoEmergencia','Teléfono de emergencia'],['motivoConsulta','Motivo de consulta','area'],['historiaActual','Historia del problema actual','area']]},
 {title:'Antecedentes y hábitos',fields:[['antecedentesPersonales','Antecedentes personales','area'],['antecedentesFamiliares','Antecedentes familiares','area'],['alergias','Alergias e intolerancias','area'],['medicacionHabitual','Medicación habitual','area'],['vacunacion','Vacunación','area'],['habitos','Hábitos y contexto relevante','area']]},
 {title:'Valoración clínica',fields:[['constantes','Constantes (TA, FC, temperatura, saturación, peso, talla...)','area'],['exploracion','Exploración física / valoración','area'],['pruebas','Pruebas complementarias y resultados','area']]},
 {title:'Diagnóstico y plan',fields:[['diagnostico','Diagnóstico / impresión clínica','area'],['cie10','Código CIE-10 (si procede)'],['tratamiento','Plan de tratamiento','area'],['prescripciones','Prescripciones / indicaciones','area'],['recomendaciones','Recomendaciones y educación sanitaria','area'],['seguimiento','Seguimiento y próxima revisión','area'],['derivacion','Derivación / interconsulta','area']]},
 {title:'Cierre y notas',fields:[['consentimiento','Consentimiento y documentación (anotaciones)','area'],['observaciones','Otras observaciones','area'],['estado','Estado','select']]}
];
function loadRecords(){
 try { const value=JSON.parse(localStorage.getItem(KEY)||'[]'); return Array.isArray(value)?value:[]; }
 catch { return []; }
}
export default function Dashboard(){
 const [records,setRecords]=useState(loadRecords);
 const [form,setForm]=useState(empty);
 const [editing,setEditing]=useState('');
 const [search,setSearch]=useState('');
 const [saved,setSaved]=useState(false);
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(records));},[records]);
 const visible=useMemo(()=>records.filter(record=>{
  const text=[record.nombre,record.apellidos,record.documento,record.numero].join(' ').toLowerCase();
  return text.includes(search.toLowerCase());
 }),[records,search]);
 const change=(key,value)=>{setForm(current=>({...current,[key]:value}));setSaved(false);};
 const fresh=()=>{setEditing('');setForm({...empty,fecha:new Date().toISOString().slice(0,10)});setSaved(false);window.scrollTo({top:0,behavior:'smooth'});};
 const save=()=>{
  if(!form.nombre.trim()&&!form.apellidos.trim()){window.alert('Escribe al menos el nombre o los apellidos para identificar la ficha.');return;}
  const id=editing||'F-'+Date.now();
  const item={...form,id};
  setRecords(current=>editing?current.map(record=>record.id===id?item:record):[item,...current]);
  setEditing(id);setSaved(true);
 };
 const edit=record=>{setForm({...empty,...record});setEditing(record.id);setSaved(false);window.scrollTo({top:0,behavior:'smooth'});};
 const remove=id=>{
  if(window.confirm('¿Eliminar esta ficha de este navegador?')){
   setRecords(current=>current.filter(record=>record.id!==id));
   if(editing===id)fresh();
  }
 };
 return (
  <Box sx={{maxWidth:1180,mx:'auto'}}>
   <Box className="no-print" sx={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:2,mb:3,flexWrap:'wrap'}}>
    <Box><Typography variant="h4" fontWeight={800} color="#123c5a">MEDICORE</Typography><Typography color="text.secondary">Fichas clínicas · Interfaz en español</Typography></Box>
    <Chip label="Datos guardados en este navegador" color="success" variant="outlined"/>
   </Box>
   <Alert className="no-print" severity="warning" sx={{mb:2}}>Demostración educativa con datos ficticios. No introduzcas datos reales de pacientes ni la utilices como historia clínica oficial. No está certificada para uso sanitario.</Alert>
   <Grid className="no-print" container spacing={2} sx={{mb:1}}>
    <Grid item xs={12} md={4}><Card><CardContent><Typography color="text.secondary">Fichas guardadas</Typography><Typography variant="h3" fontWeight={800}>{records.length}</Typography></CardContent></Card></Grid>
    <Grid item xs={12} md={8}><Card><CardContent><Stack direction={{xs:'column',sm:'row'}} spacing={1}>
     <TextField fullWidth size="small" placeholder="Buscar ficha por nombre, documento o referencia" value={search} onChange={event=>setSearch(event.target.value)} InputProps={{startAdornment:<SearchIcon sx={{mr:1}}/>}}/>
     <Button variant="contained" startIcon={<AddIcon/>} onClick={fresh}>Nueva ficha</Button>
    </Stack></CardContent></Card></Grid>
   </Grid>
   <Card id="print-area" sx={{mt:2}}>
    <CardContent sx={{p:{xs:2,md:4}}}>
     <Stack direction={{xs:'column',sm:'row'}} justifyContent="space-between" alignItems={{sm:'center'}} spacing={1} sx={{mb:2}}>
      <Box><Typography variant="h5" fontWeight={750}>{editing?'Editar ficha clínica':'Nueva ficha clínica'}</Typography><Typography color="text.secondary" variant="body2">Rellena todos los apartados que necesites.</Typography></Box>
      <Stack className="no-print" direction="row" spacing={1}><Button variant="outlined" startIcon={<PrintIcon/>} onClick={()=>window.print()}>Imprimir / PDF</Button><Button variant="contained" startIcon={<SaveIcon/>} onClick={save}>Guardar ficha</Button></Stack>
     </Stack>
     {saved&&<Alert severity="success" sx={{mb:2}}>Ficha guardada en este navegador.</Alert>}
     {groups.map(group=>(
      <Box key={group.title} sx={{mb:3}}>
       <Divider sx={{mb:2}}/>
       <Typography variant="h6" color="primary.dark" fontWeight={750} sx={{mb:2}}>{group.title}</Typography>
       <Grid container spacing={2}>
        {group.fields.map(([key,label,type])=>(
         <Grid item xs={12} sm={type==='area'?12:6} key={key}>
          {type==='select'?(
           <TextField select fullWidth label={label} value={form[key]} onChange={event=>change(key,event.target.value)}>
            <MenuItem value="Abierta">Abierta</MenuItem><MenuItem value="En seguimiento">En seguimiento</MenuItem><MenuItem value="Cerrada">Cerrada</MenuItem>
           </TextField>
          ):(
           <TextField fullWidth label={label} type={type==='date'?'date':'text'} multiline={type==='area'} minRows={type==='area'?3:undefined} InputLabelProps={type==='date'?{shrink:true}:undefined} value={form[key]??''} onChange={event=>change(key,event.target.value)}/>
          )}
         </Grid>
        ))}
       </Grid>
      </Box>
     ))}
     <Stack className="no-print" direction="row" justifyContent="flex-end" spacing={1}><Button onClick={fresh}>Limpiar</Button><Button variant="contained" startIcon={<SaveIcon/>} onClick={save}>Guardar ficha</Button></Stack>
    </CardContent>
   </Card>
   <Box className="no-print" sx={{mt:3,mb:5}}>
    <Typography variant="h5" fontWeight={750} sx={{mb:2}}>Fichas guardadas</Typography>
    {visible.length===0?(
     <Alert severity="info">Todavía no hay fichas guardadas. Crea una nueva para empezar.</Alert>
    ):(
     <Stack spacing={1}>
      {visible.map(record=>(
       <Card key={record.id}>
        <CardContent sx={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:1,flexWrap:'wrap'}}>
         <Box>
          <Typography fontWeight={700}>{[record.nombre,record.apellidos].filter(Boolean).join(' ')||'Sin nombre'} · {record.numero||record.id}</Typography>
          <Typography variant="body2" color="text.secondary">{record.fecha||'Sin fecha'} · {record.diagnostico||'Sin diagnóstico anotado'}</Typography>
         </Box>
         <Stack direction="row">
          <IconButton aria-label="Editar ficha" onClick={()=>edit(record)}><EditIcon/></IconButton>
          <IconButton aria-label="Eliminar ficha" color="error" onClick={()=>remove(record.id)}><DeleteOutlineIcon/></IconButton>
         </Stack>
        </CardContent>
       </Card>
      ))}
     </Stack>
    )}
   </Box>
   <style>{'@media print {.no-print{display:none!important} body{background:white!important} #print-area{box-shadow:none!important;border:0!important} @page{size:A4;margin:15mm}}'}</style>
  </Box>
 );
}