'use client';
import {useEffect,useState} from 'react';
import {Plus,Pencil,Check,X} from 'lucide-react';
const format=(n:number)=>new Intl.NumberFormat('en-AE',{style:'currency',currency:'AED'}).format(n);
export default function RequestAmount({amount=null,editable=false,onSave,busy=false}:{amount?:number|null;editable?:boolean;onSave?:(value:string)=>Promise<boolean|undefined>;busy?:boolean}){
 const [open,setOpen]=useState(false),[value,setValue]=useState(amount==null?'':String(amount));
 useEffect(()=>{setValue(amount==null?'':String(amount));setOpen(false)},[amount]);
 const draft=!onSave,shown=draft?(value===''?null:Number(value)):amount;
 async function save(){if(await onSave?.(value))setOpen(false)}
 return <div className="request-amount"><div className="request-amount-heading"><span>Total amount (AED)</span>{shown!=null&&<strong>{format(shown)}</strong>}{editable&&!open&&<button type="button" className="secondary" onClick={()=>setOpen(true)}>{shown==null?<Plus size={15}/>:<Pencil size={14}/ >}{shown==null?'Enter total amount':'Edit total amount'}</button>}{!editable&&shown==null&&<small>Not entered</small>}</div>{draft&&!open&&<input type="hidden" name="totalAmount" value={value}/ >}{open&&<div className="request-amount-edit"><label>Total amount for all requested items<input aria-label="Total amount (AED)" name={draft?'totalAmount':undefined} inputMode="decimal" type="number" min="0" max="100000000" step="0.01" placeholder="0.00" value={value} onChange={e=>setValue(e.target.value)}/></label>{!draft&&<><button type="button" className="primary" disabled={busy||(value!==''&&(!Number.isFinite(Number(value))||Number(value)<0||Number(value)>100000000))} onClick={save}><Check size={15}/>Save total</button><button type="button" className="icon-button" aria-label="Cancel total amount edit" onClick={()=>{setValue(amount==null?'':String(amount));setOpen(false)}}><X size={16}/></button></>}</div>}</div>
}
