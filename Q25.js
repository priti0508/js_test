
function findMostFrequentCustomer(customer) {
  return customer.reduce((max, c) =>
    c.visits > max.visits ? c : max
  );
}

let list = [
  {name: "A", visits: 2},
  {name: "B", visits: 5}
];

console.log(findMostFrequentCustomer(list));