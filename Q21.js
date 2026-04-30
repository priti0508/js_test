
const calculateBill = (services) => {
  return services.reduce((sum, s) => sum + s, 0);
};

console.log(calculateBill([100, 200, 300]));