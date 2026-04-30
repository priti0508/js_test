
function totalorder(...amounts) {
  return amounts.reduce((sum, a) => sum + a, 0);
}

console.log(totalorder(12, 20, 3));
