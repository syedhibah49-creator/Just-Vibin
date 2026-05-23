async function run() {
  const value = document.getElementById("input").value;

  const res = await fetch("http://127.0.0.1:5000/api", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: value
    })
  });

  const data = await res.json();

  document.getElementById("output").innerText = data.result;
}

function run() {

  const value =
    document.getElementById("input").value;

  document.getElementById("output").innerText =
   "You typed: " + value;
}
//let cart = 0;

//function addToCart() {
  cart++;

 // document.getElementById("cartCount").innerText = cart;
//}