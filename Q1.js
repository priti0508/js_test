let customer = [];

// Create
function createcustomer(customer) {
  customer.push(customer);
}

// Read
function readcustomer() {
  console.log("All customer:", customer);
}

// Update
function updatecustomer(customerNo, orderAmount) {
  let customer = customer.find(a => c.customerNumber === customerNo);
  if (customer) {
    customer.amount = orderAmount;
    console.log("customer Updated");
  } else {
    console.log("customer not found");
  }
}

// Delete
function deletecustomer(customerNo) {
  customer = accounts.filter(c => c.customerNumber !== customerNo);
  console.log("customer Deleted");
}

// Sample data
createcustomer({ customerNumber: 101, name: "Priti", amount: 5000 });
createAccount({ customerNumber: 102, name: "priya", amount: 3000 });

// Operations
readcustomer();
updatecustomer(101, 8000);
deletecustomer(102);
readcustomer();