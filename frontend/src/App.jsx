import {Navigate,Route,Routes} from 'react-router-dom';
import AppShell from './components/AppShell.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ResourcePage from './pages/ResourcePage.jsx';

export default function App(){
 return <Routes>
  <Route path="/" element={<AppShell/>}>
   <Route index element={<Dashboard/>}/>
   {['patients','doctors','appointments','clinical_records','medications','prescriptions','lab_tests','invoices','payments','users'].map(r=><Route key={r} path={r} element={<ResourcePage resource={r}/>}/>)}
  </Route>
  <Route path="/login" element={<Navigate to="/" replace/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}