import {afterEach,expect,it,vi} from 'vitest';
import {cleanup,render,screen,fireEvent} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {ExpenseForm} from './ExpenseForm';
const members=[{id:'m1',name:'Aarav'},{id:'m2',name:'Diya'}];
afterEach(cleanup);
it('shows multiple validation errors and does not save',()=>{const save=vi.fn();render(<MemoryRouter><ExpenseForm members={members} onSave={save}/></MemoryRouter>);fireEvent.change(screen.getByLabelText('Amount (₹)'),{target:{value:'-10'}});fireEvent.click(screen.getByRole('button',{name:'Save expense'}));expect(screen.getByText('Description is required')).toBeTruthy();expect(screen.getByText('Amount must be more than ₹0')).toBeTruthy();expect(screen.getByText('Choose who paid')).toBeTruthy();expect(save).not.toHaveBeenCalled()});
it('saves valid input in paise',()=>{const save=vi.fn();render(<MemoryRouter><ExpenseForm members={members} onSave={save}/></MemoryRouter>);fireEvent.change(screen.getByLabelText('Description'),{target:{value:'Dinner'}});fireEvent.change(screen.getByLabelText('Amount (₹)'),{target:{value:'100.01'}});fireEvent.change(screen.getByLabelText('Paid by'),{target:{value:'m1'}});fireEvent.change(screen.getByLabelText('Category'),{target:{value:'Food'}});fireEvent.click(screen.getByRole('button',{name:'Save expense'}));expect(save).toHaveBeenCalledWith(expect.objectContaining({description:'Dinner',amount:10001,paidBy:'m1',category:'Food',split:{type:'equal',memberIds:['m1','m2']}}))});
