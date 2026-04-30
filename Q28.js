
  function getorder() {
  return new Promise(resolve => {
    setTimeout(() => resolve(5000), 1000);
  });
}

async function showorder() {
  let bal = await getorder();
  console.log("order:", 1);
}

showorder();