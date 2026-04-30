function restaurantunavailability() {
  throw "fail order";
}

function order() {
  order(); 
}

try {
  startorder();
} catch (error) {
  console.log("Error:", error);
}