import {configureStore,createSlice,type PayloadAction} from '@reduxjs/toolkit';
import {useDispatch,useSelector} from 'react-redux';
import type {Expense,Trip} from '../types';
import {loadTrip,saveExpenses} from '../utils/storage';
const slice=createSlice({name:'trip',initialState:loadTrip(),reducers:{addExpense(state,action:PayloadAction<Expense>){state.expenses.push(action.payload)},deleteExpense(state,action:PayloadAction<string>){state.expenses=state.expenses.filter(e=>e.id!==action.payload)}}});
export const {addExpense,deleteExpense}=slice.actions;
export function createAppStore(initial:Trip=loadTrip()){return configureStore({reducer:{trip:slice.reducer},preloadedState:{trip:initial}})}
export const store=createAppStore();
store.subscribe(()=>saveExpenses(store.getState().trip.expenses));
export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch;
export const useAppDispatch=useDispatch.withTypes<AppDispatch>();
export const useAppSelector=useSelector.withTypes<RootState>();
