import {useState,type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {categories,type Draft,type Expense,type Member} from '../types';
import {today} from '../utils/money';
import {validate} from '../utils/validation';
export function ExpenseForm({members,onSave}:{members:Member[];onSave:(e:Omit<Expense,'id'>)=>void}){
 const [draft,setDraft]=useState<Draft>({description:'',amount:'',paidBy:'',date:today(),category:'',type:'equal',memberIds:members.map(m=>m.id),shares:{}});
 const [errors,setErrors]=useState<Record<string,string>>({});
 function update<K extends keyof Draft>(key:K,value:Draft[K]){setDraft(d=>({...d,[key]:value}));}
 function error(key:string){return errors[key]?<span className="error" id={`${key}-error`} role="alert">{errors[key]}</span>:null}
 function attrs(key:string){return {'aria-invalid':!!errors[key],'aria-describedby':errors[key]?`${key}-error`:undefined};}
 function submit(e:FormEvent){e.preventDefault();const result=validate(draft,members);setErrors(result.errors);if(result.expense)onSave(result.expense);}
 return <form onSubmit={submit} noValidate className="panel form"><label>Description<input value={draft.description} onChange={e=>update('description',e.target.value)} {...attrs('description')}/>{error('description')}</label>
 <div className="fields"><label>Amount (₹)<input inputMode="decimal" value={draft.amount} onChange={e=>update('amount',e.target.value)} {...attrs('amount')}/>{error('amount')}</label><label>Paid by<select value={draft.paidBy} onChange={e=>update('paidBy',e.target.value)} {...attrs('paidBy')}><option value="">Choose member</option>{members.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select>{error('paidBy')}</label><label>Date<input type="date" max={today()} value={draft.date} onChange={e=>update('date',e.target.value)} {...attrs('date')}/>{error('date')}</label><label>Category<select value={draft.category} onChange={e=>update('category',e.target.value)} {...attrs('category')}><option value="">Choose category</option>{categories.map(c=><option key={c}>{c}</option>)}</select>{error('category')}</label></div>
 <fieldset><legend>Split type</legend><div className="choices">{(['equal','exact','percent'] as const).map(t=><label key={t}><input type="radio" name="split" checked={draft.type===t} onChange={()=>{setDraft(d=>({...d,type:t,shares:{}}));setErrors({});}}/>{t==='equal'?'Equally':t==='exact'?'Exact amounts':'Percentages'}</label>)}</div></fieldset>
 <fieldset {...attrs('split')}><legend>Members</legend>{members.map(m=><div className="member" key={m.id}>{draft.type==='equal'?<label><input type="checkbox" checked={draft.memberIds.includes(m.id)} onChange={e=>update('memberIds',e.target.checked?[...draft.memberIds,m.id]:draft.memberIds.filter(id=>id!==m.id))}/>{m.name}</label>:<label>{m.name} ({draft.type==='exact'?'₹':'%'})<input inputMode="decimal" value={draft.shares[m.id]??''} placeholder="0" onChange={e=>update('shares',{...draft.shares,[m.id]:e.target.value})} {...attrs(m.id)}/>{error(m.id)}</label>}</div>)}{error('split')}</fieldset>
 <div className="actions"><Link className="button secondary" to="/">Cancel</Link><button type="submit">Save expense</button></div></form>
}
