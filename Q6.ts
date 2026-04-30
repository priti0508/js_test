function getOrderInfo<T>(info: T): T {
  return info;
}

console.log(getOrderInfo<string>("Priti"));
console.log(getOrderInfo<number>(101));