import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Alert,Box,Button,Card,CardContent,FormControl,InputLabel,MenuItem,Select,Stack,TextField,Typography} from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import {useAuth} from '../context/AuthContext.jsx';

const roles=[
 ['Administrator','Administrador'],
 ['Doctor','Médico'],
 ['Nurse','Enfermería'],
 ['Receptionist','Recepción'],
 ['Pharmacist','Farmacia'],
 ['Laboratory Technician','Laboratorio']
];
export default function Login(){
 const [password,setPassword]=useState('');
 const [selectionToken,setSelectionToken]=useState('');
 const [role,setRole]=useState('Receptionist');
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const {verifyPassword,selectRole}=useAuth();
 const nav=useNavigate();
 const submitPassword=async e=>{
  e.preventDefault();setBusy(true);setError('');
  try{const token=await verifyPassword(password);setSelectionToken(token);}
  catch(x){setError(x.response?.data?.error||'No se ha podido iniciar sesión');}
  finally{setBusy(false);}
 };
 const submitRole=async e=>{
  e.preventDefault();setBusy(true);setError('');
  try{await selectRole(selectionToken,role);nav('/');}
  catch(x){setError(x.response?.data?.error||'No se ha podido seleccionar el rol');}
  finally{setBusy(false);}
 };
 const back=()=>{setSelectionToken('');setPassword('');setError('');};
 return <Box sx={{minHeight:'100vh',display:'grid',placeItems:'center',p:2,background:'linear-gradient(135deg,#eaf3fb,#f7fafc)'}}>
  <Card sx={{width:'100%',maxWidth:440,borderRadius:3,boxShadow:'0 16px 48px rgba(20,50,80,.12)'}}>
   <CardContent sx={{p:4}}>
    <Stack spacing={2.2} component="form" onSubmit={selectionToken?submitRole:submitPassword}>
     <LocalHospitalIcon color="primary" sx={{fontSize:44}}/>
     <Typography variant="h5" fontWeight={800}>MEDICORE</Typography>
     <Typography color="text.secondary">Sistema de gestión sanitaria</Typography>
     {error&&<Alert severity="error">{error}</Alert>}
     {!selectionToken?<>
      <TextField label="Contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" required autoFocus/>
      <Button type="submit" variant="contained" size="large" disabled={busy}>{busy?'Comprobando…':'Iniciar sesión'}</Button>
     </>:<>
      <Typography fontWeight={600}>¡Acceso correcto! Ahora elige tu rol.</Typography>
      <FormControl fullWidth>
       <InputLabel id="role-label">Rol</InputLabel>
       <Select labelId="role-label" label="Rol" value={role} onChange={e=>setRole(e.target.value)}>
        {roles.map(([value,label])=><MenuItem key={value} value={value}>{label}</MenuItem>)}
       </Select>
      </FormControl>
      <Button type="submit" variant="contained" size="large" disabled={busy}>{busy?'Entrando…':'Continuar'}</Button>
      <Button type="button" color="inherit" onClick={back}>Volver</Button>
     </>}
     <Typography variant="caption" color="text.secondary">Demostración con datos ficticios. No introduzcas información real de pacientes.</Typography>
    </Stack>
   </CardContent>
  </Card>
 </Box>;
}
