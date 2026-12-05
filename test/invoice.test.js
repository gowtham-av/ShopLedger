'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  {
    name: 'CURRENT BEHAVIOUR: order 1001, 5% and 12% lines without coupon',
    items: [
      { name: 'Unpolished Toor Dal 1kg', sku: 'GRN-002', hsn: '0713', price: 165, qty: 2, gstRate: 5 },
      { name: 'A2 Gir Cow Ghee 500ml', sku: 'DRY-001', hsn: '0405', price: 450, qty: 1, gstRate: 12 }
    ],
    coupon: '',
    invoiceExpected: { subtotal: 780, discount: 0, tax: 70.5, cgst: 35.25, sgst: 35.25, total: 850.5, slabs: [5, 12] },
    checkoutExpected: { subtotal: 780, discount: 0, tax: 70.5, total: 850.5 }
  },
  {
    name: 'CURRENT BEHAVIOUR: order 1002 SAVE10 discount is applied before GST',
    items: [
      { name: 'Indrayani Basmati Rice 5kg', sku: 'GRN-001', hsn: '1006', price: 640, qty: 1, gstRate: 5 },
      { name: 'Cold-Pressed Sunflower Oil 1L', sku: 'OIL-001', hsn: '1512', price: 190, qty: 2, gstRate: 5 }
    ],
    coupon: 'SAVE10',
    invoiceExpected: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9, slabs: [5, 5] },
    checkoutExpected: { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9 }
  },
  {
    name: 'CURRENT BEHAVIOUR: order 1004 SAVE10 respects the ₹150 discount cap',
    items: [
      { name: 'Cold-Pressed Groundnut Oil 5L', sku: 'OIL-002', hsn: '1508', price: 1120, qty: 2, gstRate: 5 }
    ],
    coupon: 'SAVE10',
    invoiceExpected: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5, slabs: [5] },
    checkoutExpected: { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 }
  },
  {
    name: 'CURRENT BEHAVIOUR: order 1008 all 18% lines without coupon',
    items: [
      { name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', price: 140, qty: 1, gstRate: 18 },
      { name: 'Kokum Sherbet Concentrate 750ml', sku: 'BEV-003', hsn: '2106', price: 180, qty: 2, gstRate: 18 }
    ],
    coupon: '',
    invoiceExpected: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590, slabs: [18, 18] },
    checkoutExpected: { subtotal: 500, discount: 0, tax: 90, total: 590 }
  }
];

for (const scenario of cases) {
  test(scenario.name, () => {
    const figures = invoice.computeInvoiceFigures({ items: scenario.items, coupon: scenario.coupon });
    const checkout = pricing.computeTotals(scenario.items, scenario.coupon);

    assert.deepEqual(
      {
        subtotal: figures.subtotal,
        discount: figures.discount,
        tax: figures.tax,
        cgst: figures.cgst,
        sgst: figures.sgst,
        total: figures.total,
        slabs: figures.rows.map((row) => row.gstPercent)
      },
      scenario.invoiceExpected
    );
    assert.deepEqual(
      { subtotal: checkout.subtotal, discount: checkout.discount, tax: checkout.tax, total: checkout.total },
      scenario.checkoutExpected
    );
  });
}

test('Invoice matches checkout totals, GST slabs, and per-line GST', () => {
  for (const scenario of cases) {
    const figures = invoice.computeInvoiceFigures({ items: scenario.items, coupon: scenario.coupon });
    const checkout = pricing.computeTotals(scenario.items, scenario.coupon);

    assert.deepEqual(
      { subtotal: figures.subtotal, discount: figures.discount, tax: figures.tax, total: figures.total },
      { subtotal: checkout.subtotal, discount: checkout.discount, tax: checkout.tax, total: checkout.total },
      scenario.name
    );
    assert.deepEqual(
      figures.rows.map((row) => ({ gstPercent: row.gstPercent, lineTax: row.lineTax })),
      checkout.lines.map((line) => ({ gstPercent: line.gstPercent, lineTax: line.tax })),
      scenario.name
    );
  }
});
