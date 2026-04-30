class InvalidOrderException extends Error {
constructor(msg) {
    super(msg);
    this.name = "InvalidOrderException";
  }
}
function checkorder(id) {
  if (id <= 0) {
    throw new InvalidOrderException("Invalid order");
  }
}

try {
  checkorder(-1);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
