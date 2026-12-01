/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  /**
   * @param {import('../repositories/Ledger.js').Ledger} expenses - Ledger of expenses.
   * @param {import('../repositories/Ledger.js').Ledger} salaries - Ledger of salaries.
   */
  constructor(expenses, salaries) {
    this.expenses = expenses.findAll();
    this.salaries = salaries.findAll();
  }

  /**
   * Returns the summary totals, each rounded to 2 decimal places.
   *
   * @returns {{ salary: number, basic: number, extra: number, total: number, savings: number }}
   */
  getSummary() {
    // TODO: Add up the amounts of all salaries.
    const salaryTotal = this.salaries.reduce((sum, salary) => sum + salary.amount, 0);
    // TODO: Add up the expense amounts by category (basic and extra),
    //       and the overall total of all expenses.
    const basicTotal = this.expenses.filter(e => e.category === 'basic').reduce((sum, e) => sum + e.amount, 0);
    const extraTotal = this.expenses.filter(e => e.category === 'extra').reduce((sum, e) => sum + e.amount, 0);
    const totalExpenses = this.expenses.reduce((sum, e) => sum + e.amount, 0);

    // TODO: Calculate savings as total salary minus total expenses.
    const savings = salaryTotal - totalExpenses;

    // TODO: Round every total to 2 decimal places.
    return {
      salary: Math.round(salaryTotal * 100) / 100,
      basic: Math.round(basicTotal * 100) / 100,
      extra: Math.round(extraTotal * 100) / 100,
      total: Math.round(totalExpenses * 100) / 100,
      savings: Math.round(savings * 100) / 100
    };
  }
}