// billing toggle for the pricing cards

const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {
  // change every price using the numbers stored in the html
  prices.forEach(function (price) {
    const amount = Number(price.dataset[period]);
    price.textContent = amount.toLocaleString("en-IN");
  });

  // change the label under each price
  units.forEach(function (unit) {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });

  // highlight the right button
  monthlyBtn.classList.toggle("active", period === "monthly");
  yearlyBtn.classList.toggle("active", period === "yearly");
  monthlyBtn.setAttribute("aria-pressed", period === "monthly");
  yearlyBtn.setAttribute("aria-pressed", period === "yearly");
}

monthlyBtn.addEventListener("click", function () {
  setPeriod("monthly");
});

yearlyBtn.addEventListener("click", function () {
  setPeriod("yearly");
});

setPeriod("monthly");
