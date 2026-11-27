import sample from '../data/sample-data.json';
import {type Expense,type Member,type Trip,isCategory} from '../types';
import {validate} from './validation';
const key='trip-splitter-expenses-v1';
function record(v:unknown):v is Record<string,unknown>{return typeof v==='object'&&v!==null&&!Array.isArray(v)}
function validExpense(v:unknown,members:Member[]):v is Expense{
 if(!record(v)||typeof v.id!=='string'||typeof v.description!=='string'||typeof v.amount!=='number'||!Number.isSafeInteger(v.amount)||typeof v.paidBy!=='string'||typeof v.date!=='string'||!isCategory(v.category)||!record(v.split)) return false;
 const s=v.split;const ids=members.map(m=>m.id);let memberIds:string[]=[];const shares:Record<string,string>={};
 if(s.type==='equal'){if(!Array.isArray(s.memberIds)||!s.memberIds.every((id:unknown):id is string=>typeof id==='string'&&ids.includes(id))||new Set(s.memberIds).size!==s.memberIds.length)return false;memberIds=s.memberIds;}
 else if(s.type==='exact'||s.type==='percent'){if(!record(s.shares))return false;for(const [id,n] of Object.entries(s.shares)){if(!ids.includes(id)||typeof n!=='number'||!Number.isFinite(n)||(s.type==='exact'&&!Number.isSafeInteger(n)))return false;shares[id]=String(s.type==='exact'?n/100:n);}}
 else return false;
 return !!validate({description:v.description,amount:String(v.amount/100),paidBy:v.paidBy,date:v.date,category:v.category,type:s.type,memberIds,shares},members).expense;
}
export function loadTrip():Trip{const members=sample.members;try{const raw=localStorage.getItem(key);if(raw!==null){const data:unknown=JSON.parse(raw);if(Array.isArray(data)&&data.every((v:unknown)=>validExpense(v,members))&&new Set(data.map(e=>e.id)).size===data.length)return {members,expenses:data};}}catch{/* Fall back to sample data. */}return {members,expenses:Array.from<unknown>(sample.expenses).filter((e):e is Expense=>validExpense(e,members))};}
export function saveExpenses(expenses:Expense[]){try{localStorage.setItem(key,JSON.stringify(expenses));}catch{/* Storage may be unavailable. */}}
