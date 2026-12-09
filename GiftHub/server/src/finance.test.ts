import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFinancialSummary } from './finance.js';

test('keeps cash balance separate from unsold inventory value', () => {
  const result = calculateFinancialSummary(
    [{ type: 'INCOME', amount: 1000 }, { type: 'EXPENSE', amount: 250 }],
    [{ status: 'AVAILABLE', purchasePrice: 400, additionalCosts: 25, salePrice: null, sellingFees: 0, shippingExpenses: 0 }],
    100,
  );
  assert.equal(result.availableBalance, 850);
  assert.equal(result.netCashFlow, 750);
  assert.equal(result.inventoryCost, 425);
});

test('calculates realized profit after purchase and selling costs for sold cards only', () => {
  const result = calculateFinancialSummary(
    [{ type: 'INCOME', amount: 900 }, { type: 'EXPENSE', amount: 550 }],
    [
      { status: 'SOLD', purchasePrice: 400, additionalCosts: 25, salePrice: 900, sellingFees: 30, shippingExpenses: 15 },
      { status: 'AVAILABLE', purchasePrice: 200, additionalCosts: 10, salePrice: null, sellingFees: 0, shippingExpenses: 0 },
    ],
  );
  assert.equal(result.realizedTradingProfit, 430);
  assert.equal(result.inventoryCost, 210);
  assert.equal(result.totalSalesRevenue, 900);
  assert.equal(result.cardsSold, 1);
  assert.equal(result.cardsAvailable, 1);
});
