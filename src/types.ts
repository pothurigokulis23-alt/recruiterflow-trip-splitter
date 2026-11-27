export const categories = ['Food','Travel','Stay','Activities','Other'] as const;
export type Category = typeof categories[number];
export interface Member { id:string; name:string }
export type Split = {type:'equal';memberIds:string[]} | {type:'exact'|'percent';shares:Record<string,number>};
export interface Expense {id:string;description:string;amount:number;paidBy:string;date:string;category:Category;split:Split}
export interface Trip {members:Member[];expenses:Expense[]}
export interface Draft {description:string;amount:string;paidBy:string;date:string;category:string;type:Split['type'];memberIds:string[];shares:Record<string,string>}
export function isCategory(value:unknown): value is Category {return categories.some(c=>c===value)}
