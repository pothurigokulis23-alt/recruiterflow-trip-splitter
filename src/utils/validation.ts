import {isCategory,type Draft,type Member,type Expense,type Split} from '../types';
import {parseMoney,formatMoney,today} from './money';
export function validate(d:Draft,members:Member[]):{errors:Record<string,string>;expense?:Omit<Expense,'id'>}{
 const errors:Record<string,string>={};const amount=parseMoney(d.amount);const ids=members.map(m=>m.id);
 if(!d.description.trim()) errors.description='Description is required';else if(d.description.trim().length>60) errors.description='Use at most 60 characters';
 if(!d.amount.trim()) errors.amount='Amount is required';else if(Number(d.amount)<=0) errors.amount='Amount must be more than ₹0';else if(amount===null) errors.amount='Enter an amount with up to 2 decimals';else if(amount>100000000) errors.amount='Amount must be at most ₹10,00,000';
 if(!ids.includes(d.paidBy)) errors.paidBy='Choose who paid';
 if(!d.date) errors.date='Date is required';else if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date)||!Number.isFinite(Date.parse(d.date))||new Date(d.date).toISOString().slice(0,10)!==d.date) errors.date='Enter a valid date';else if(d.date>today()) errors.date='Date cannot be in the future';
 if(!isCategory(d.category)) errors.category='Choose a category';
 let split:Split;
 if(d.type==='equal'){const selected=ids.filter(id=>d.memberIds.includes(id));if(!selected.length) errors.split='Select at least one member';split={type:'equal',memberIds:selected};}
 else {const shares:Record<string,number>={};let sum=0;for(const id of ids){const raw=d.shares[id]??'';const n=raw.trim()===''?0:parseMoney(raw);if(n===null||(d.type==='percent'&&n>10000)){errors[id]=d.type==='percent'?'Enter 0–100 with up to 2 decimals':'Enter a non-negative amount with up to 2 decimals';continue;}sum+=n;shares[id]=d.type==='percent'?n/100:n;}
 if(d.type==='exact'&&amount!==null&&sum!==amount) errors.split=`${formatMoney(Math.abs(amount-sum))} ${sum<amount?'left to assign':'over assigned'}`;
 if(d.type==='percent'&&sum!==10000) errors.split='Percentages must total exactly 100%';split={type:d.type,shares};}
 if(Object.keys(errors).length||amount===null||!isCategory(d.category)) return {errors};
 return {errors,expense:{description:d.description.trim(),amount,paidBy:d.paidBy,date:d.date,category:d.category,split}};
}
