import {useCallback,useEffect,useState} from 'react';import api from '../api/client.js';
export function useResource(resource){
 const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const refresh=useCallback(async(search='')=>{setLoading(true);setError('');try{const {data}=await api.get('/'+resource,{params:{search}});setRows(data.data);}catch(e){setError(e.response?.data?.error||'Unable to load records');}finally{setLoading(false);}},[resource]);
 useEffect(()=>{refresh();},[refresh]);
 const create=async payload=>{await api.post('/'+resource,payload);await refresh();};
 const update=async(id,payload)=>{await api.patch('/'+resource+'/'+id,payload);await refresh();};
 const remove=async id=>{await api.delete('/'+resource+'/'+id);await refresh();};
 return {rows,loading,error,refresh,create,update,remove};
}