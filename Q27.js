function order(status) {
  return new Promise((resolve, reject) => {
    if (status) {
      resolve("order");
    } else {
      reject("Order Rejected");
    }
  });
}

order(true)
  .then(res => console.log(res))
  .catch(err => console.log(err));
