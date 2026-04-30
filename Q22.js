let order = [{bill:1000}, {bill:2000}];

let increase = function(arr) {
  arr.forEach(p => p.bill += 500);
};

increase(order);
console.log(order);