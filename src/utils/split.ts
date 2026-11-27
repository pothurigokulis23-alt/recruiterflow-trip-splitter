import type {Expense,Member,Split} from '../types';
export function splitAmount(amount:number,split:Split):Record<string,number>{
 if(split.type==='exact') return {...split.shares};
 const weights=split.type==='equal'?split.memberIds.map(id=>({id,weight:1})):Object.entries(split.shares).map(([id,p])=>({id,weight:Math.round(p*100)}));
 const total=weights.reduce((s,w)=>s+w.weight,0);
 if(total===0) throw new Error('Empty split');
 const parts=weights.map(({id,weight})=>({id,value:Math.floor(amount*weight/total),remainder:(amount*weight)%total}));
 parts.sort((a,b)=>b.remainder-a.remainder||a.id.localeCompare(b.id));
 const left=amount-parts.reduce((s,p)=>s+p.value,0);
 return Object.fromEntries(parts.map((p,i)=>[p.id,p.value+(i<left?1:0)]));
}
export function balances(members:Member[],expenses:Expense[]):Record<string,number>{
 const result:Record<string,number>=Object.fromEntries(members.map(m=>[m.id,0]));
 for(const e of expenses){result[e.paidBy]+=e.amount;for(const [id,share] of Object.entries(splitAmount(e.amount,e.split))) result[id]-=share;}
 return result;
}
