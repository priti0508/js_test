function filterHighValueOrders(customer, level) {
  return customer.filter(c => c.severity > level);
}

let data = [
  {severity: 5},
  {severity: 2}
];

console.log(filterHighValueOrders(data, 3));