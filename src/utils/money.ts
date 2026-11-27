export function parseMoney(raw:string):number | null {
 const s=raw.trim(); if(!/^\d+(\.\d{1,2})?$/.test(s)) return null;
 const [whole,decimal='']=s.split('.'); const value=Number(whole)*100+Number(decimal.padEnd(2,'0'));
 return Number.isSafeInteger(value)?value:null;
}
export const formatMoney=(paise:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2}).format(paise/100);
export function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
