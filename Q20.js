function oreder(amount) {
  if (amount > payment) {
    throw "limit payment";
  }

  return payment - amount;
}

try {
  let newpayment = order(6000);
  console.log(newpayment);
} catch (error) {
  console.log("Error:", error);
}
