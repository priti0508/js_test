try {
  let address = null;

  if (!address) {
    throw "address missing";
  }

  console.log("Registration successful");
} catch (error) {
  console.log("Error:", error);
}