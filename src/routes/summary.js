import { Router } from 'express';

/**
 * Creates the route for /api/summary.
 *
 * @param {import('../services/SummaryService.js').SummaryService} summaryService
 * @returns {Router}
 */
// TODO: Remove this line once summaryService is used below.
export function summaryRoutes(summaryService) {
  const router = Router();

  // TODO: Respond with the totals from summaryService.getSummary() (200):
  //       { salary, basic, extra, total, savings }
  router.get('/', (req, res) => {
    const summary = summaryService.getSummary();
    res.status(200).json({
      salary: summary.salary,
      basic: summary.basic,
      extra: summary.extra,
      total: summary.total,
      savings: summary.savings
    })
  });

  return router;
}