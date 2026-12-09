export type FinancialTransaction = { type: string; amount: number };
export type FinancialCard = {
  status: string;
  purchasePrice: number;
  additionalCosts: number;
  salePrice: number | null;
  sellingFees: number;
  shippingExpenses: number;
};

/** Cash and trading inventory are deliberately calculated as separate measures. */
export function calculateFinancialSummary(
  transactions: FinancialTransaction[],
  cards: FinancialCard[],
  openingBalance = 0,
) {
  const income = transactions.filter(t => t.type === 'INCOME').reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'EXPENSE').reduce((sum, t) => sum + t.amount, 0);
  const availableCards = cards.filter(c => c.status === 'AVAILABLE');
  const soldCards = cards.filter(c => c.status === 'SOLD');
  const inventoryCost = availableCards.reduce((sum, c) => sum + c.purchasePrice + c.additionalCosts, 0);
  const realizedTradingProfit = soldCards.reduce(
    (sum, c) => sum + (c.salePrice ?? 0) - c.purchasePrice - c.additionalCosts - c.sellingFees - c.shippingExpenses,
    0,
  );
  return {
    income,
    expenses,
    netCashFlow: income - expenses,
    availableBalance: openingBalance + income - expenses,
    inventoryCost,
    realizedTradingProfit,
    totalCards: cards.length,
    cardsSold: soldCards.length,
    cardsAvailable: availableCards.length,
    totalSalesRevenue: soldCards.reduce((sum, c) => sum + (c.salePrice ?? 0), 0),
  };
}
