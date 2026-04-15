// Write your JavaScript here
const customerAmount = document.querySelector(".customer-amount");
const itemPrice = document.querySelector(".item-amount");
const quaters= document.querySelector(".quaters");
const dimes= document.querySelector(".dimes");
const nickels= document.querySelector(".nickels");
const pennies= document.querySelector(".pennies");
const dollar= document.querySelector(".dollar");
const button= document.querySelector(".button");
console.log(nickels)

button.addEventListener("click", () => {
  let customer =customerAmount.value;
  let price =itemPrice.value;

  // Validate input
  if (!customer || !price) {
    alert("Please enter valid numbers");
    return;
  };

  if (customer < price) {
    alert("Customer did not give enough money");
    return;
  };

  let change = Math.round((customer - price) * 100);

  // Calculate denominations
  let dollars = Math.floor(change / 100);
  change %= 100;

  let quarters = Math.floor(change / 25);
  change %= 25;

  let dimesCount = Math.floor(change / 10);
  change %= 10;

  let nickelsCount = Math.floor(change / 5);
  change %= 5;

  let penniesCount = change;

  // Display results
  dollar.value = dollars;
  quaters.value= quarters;
  dimes.value= dimesCount;
  nickels.value= nickelsCount;
  pennies.value= penniesCount;
});