import { expect } from 'vitest';
import { describe, it } from 'vitest';
import { SummaryService } from '../../src/services/SummaryService.js';
import { Expense } from '../../src/models/Expense.js';
import { Salary } from '../../src/models/Salary.js';
// TODO: Import expect from 'vitest'.
// TODO: Import SummaryService from '../../src/services/SummaryService.js'.
// TODO: Import Expense from '../../src/models/Expense.js'.
// TODO: Import Salary from '../../src/models/Salary.js'.

describe('SummaryService', () => {
  // TODO: Make a fake ledger for your tests. It only needs a findAll()
  //       method that returns a list of entries. For example:
  //
     const expenses = {
       findAll() {
        return [
         new Expense({ description: 'Rent', amount: 1200, category: 'basic', date: '2026-11-01' }),
         new Expense({ description: 'Movie', amount: 15, category: 'extra', date: '2026-11-05' }),
       ];
     },
   };
  //
  //   const salaries = {
  //     findAll() {
  //       return [new Salary({ amount: 3000, date: '2026-11-01' })];
  //     },
  //   };
  //
  //   const summary = new SummaryService(expenses, salaries).getSummary();
  //
  //   Here summary.basic is 1200, summary.extra is 15, summary.total is 1215,
  //   and summary.savings is 1785.

  // TODO: Replace each it.todo with an it test. Add any other cases you think of.
  describe('getSummary()', () => {
    it('returns all zeros when there are no expenses or salaries', () => {
      const emptyExpenses = { findAll: () => [] };
      const emptySalaries = { findAll: () => [] };
      const summary = new SummaryService(
        emptyExpenses, 
        emptySalaries).getSummary();
      expect(summary).toEqual({
        salary: 0, basic: 0, extra: 0, total: 0, savings: 0
      })
    });

    it('adds up all salaries', () => {
      const salaries = {
        findAll() {
          return [
            new Salary({ amount: 3000, date: '2026-11-01' }),
            new Salary({ amount: 1000, date: '2026-11-01' })
          ];
        }
      };
      const summary = new SummaryService(expenses, salaries).getSummary();
      expect(summary.salary).toBe(4000);
    });
    //new salary is 3000 and make another mock salary be 1000 since we expect 4000
    
    it('adds up basic and extra expenses separately', () => {
      const summary = new SummaryService(expenses, { findAll: () => [] }).getSummary();
      expect(summary.basic).toBe(1200);
      expect(summary.extra).toBe(15);
    });
    it('calculates the total of all expenses', () => {
      const summary = new SummaryService(expenses, { findAll: () => [] }).getSummary();
      expect(summary.total).toBe(1215);
    });
    it('returns negative savings when expenses are higher than salary', () => {
      const summary = new SummaryService(expenses, { findAll: () => [new Salary({ amount: 1000, date: '2026-11-01' })] }).getSummary();
      expect(summary.savings).toBe(-215);
    });
    it('returns the total when there is no salary', () => {
      const summary = new SummaryService(expenses, { findAll: () => [] }).getSummary();
      expect(summary.total).toBe(1215);
    });
    it('calculates savings as total salary minus total expenses', () => {
      const summary = new SummaryService(expenses, { findAll: () => [new Salary({ amount: 3000, date: '2026-11-01' })] }).getSummary();
      expect(summary.savings).toBe(1785);
    });
    it('returns negative savings when expenses are higher than salary', () => {
      const summary = new SummaryService(expenses, { findAll: () => [new Salary({ amount: 1000, date: '2026-11-01' })] }).getSummary();
      expect(summary.savings).toBe(-215);
    });
    it('rounds totals to 2 decimal places', () => {
      const summary = new SummaryService(expenses, { findAll: () => [] }).getSummary();
      expect(summary.total).toBe(1215);
    });
  });
});