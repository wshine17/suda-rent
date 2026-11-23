const form = document.getElementById("find");
const fromInput = form.querySelector("[name=from]");
const toInput = form.querySelector("[name=to]");
const dateError = document.getElementById("date-error");

function iso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

const today = new Date();
const start = new Date(today);
start.setDate(today.getDate() + 1);
const end = new Date(today);
end.setDate(today.getDate() + 3);
fromInput.value = iso(start);
toInput.value = iso(end);
fromInput.min = iso(today);
toInput.min = fromInput.value;

fromInput.addEventListener("change", function () {
  toInput.min = fromInput.value;
  dateError.textContent = "";
  if (toInput.value && toInput.value <= fromInput.value) toInput.value = "";
});

form.addEventListener("submit", function (event) {
  if (toInput.value <= fromInput.value) {
    event.preventDefault();
    dateError.textContent = "还车日要晚于取车日";
  }
});

const featured = document.getElementById("featured");
featured.innerHTML = CARS.filter(function (car) { return car.featured; }).map(function (car) {
  const query = new URLSearchParams({ id: car.id, city: car.cities[0] });
  return (
    '<article class="ticket">' +
      '<div class="stub">' + carSvg(car.body) + "</div>" +
      '<div class="body">' +
        '<p class="meta">' + car.kind + " · " + car.body + " · " + car.seats + " 座</p>" +
        '<h3 class="name">' + car.name + "</h3>" +
        '<p class="meta">' + car.note + "</p>" +
        '<div class="price-row">' +
          '<p class="price">' + yuan(car.price) + " <small>/ 天</small></p>" +
          '<a class="btn slim" href="book.html?' + query.toString() + '">预订</a>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}).join("");
