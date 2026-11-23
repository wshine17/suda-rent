const params = new URLSearchParams(location.search);
const state = {
  city: params.get("city") || "上海",
  from: params.get("from") || "",
  to: params.get("to") || "",
  chip: "all",
};

const cities = ["上海", "杭州", "成都", "深圳"];
if (cities.indexOf(state.city) === -1) state.city = "上海";

const citySelect = document.getElementById("city");
citySelect.innerHTML = cities.map(function (city) {
  return '<option' + (city === state.city ? " selected" : "") + ">" + city + "</option>";
}).join("");

const list = document.getElementById("list");
const empty = document.getElementById("empty");
const title = document.getElementById("page-title");
const tripLabel = document.getElementById("trip-label");

function bookHref(car) {
  const query = new URLSearchParams({ id: car.id, city: state.city });
  if (state.from) query.set("from", state.from);
  if (state.to) query.set("to", state.to);
  return "book.html?" + query.toString();
}

function visibleCars() {
  return CARS.filter(function (car) {
    if (car.cities.indexOf(state.city) === -1) return false;
    if (state.chip === "ev") return car.kind === "电动";
    if (state.chip === "suv") return car.body === "SUV";
    if (state.chip === "cheap") return car.price <= 200;
    return true;
  });
}

function render() {
  const days = tripDays(state.from, state.to);
  title.textContent = state.city + "可租的车";
  if (state.from && state.to) {
    tripLabel.textContent = zhDate(state.from) + " 取 · " + zhDate(state.to) + " 还 · " + days + " 天";
  } else {
    tripLabel.textContent = "未选日期，价格按一天显示";
  }
  const cars = visibleCars();
  empty.hidden = cars.length > 0;
  list.innerHTML = cars.map(function (car) {
    const total = car.price * days;
    const totalText = days > 1 ? yuan(total) + " / " + days + " 天" : yuan(car.price) + " <small>/ 天</small>";
    return (
      '<article class="ticket">' +
        '<div class="stub">' + carSvg(car.body) + "</div>" +
        '<div class="body">' +
          '<p class="meta">' + car.kind + " · " + car.body + " · " + car.seats + " 座</p>" +
          '<h2 class="name">' + car.name + "</h2>" +
          '<p class="meta">' + car.note + " · " + car.cities.join("、") + "</p>" +
          '<div class="price-row">' +
            '<p class="price">' + totalText + "</p>" +
            '<a class="btn slim" href="' + bookHref(car) + '">预订</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }).join("");
}

citySelect.addEventListener("change", function () {
  state.city = citySelect.value;
  const query = new URLSearchParams(location.search);
  query.set("city", state.city);
  history.replaceState(null, "", "cars.html?" + query.toString());
  render();
});

document.querySelectorAll(".chip").forEach(function (button) {
  button.addEventListener("click", function () {
    state.chip = button.getAttribute("data-chip");
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip === button));
    });
    render();
  });
});

render();
