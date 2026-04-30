let order = [
  {bill: 100, severity: 5},
  {bill: 200, severity: 2}
];

// map
let ordertotals = order.map(p => p.bill + 50);
console.log(ordertotals);

// filter
let high = order.filter(p => p.severity > 3);
console.log(high);

// reduce
let total = order.reduce((sum, p) => sum + p.bill, 0);
console.log(total);

