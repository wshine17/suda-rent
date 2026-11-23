const params = new URLSearchParams(location.search);
const car = CARS.find(function (item) { return item.id === params.get("id"); });
const summary = document.getElementById("summary");
const form = document.getElementById("book");
const receipt = document.getElementById("receipt");
const error = document.getElementById("form-error");
const citySelect = document.getElementById("book-city");
const fromInput = form.querySelector("[name=from]");
const toInput = form.querySelector("[name=to]");

function iso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

if (!car) {
  summary.innerHTML = '先去车队挑一辆车。<a href="cars.html">打开车队</a>';
} else {
  const cities = car.cities;
  const wanted = params.get("city");
  const city = cities.indexOf(wanted) === -1 ? cities[0] : wanted;
  citySelect.innerHTML = cities.map(function (name) {
    return '<option' + (name === city ? " selected" : "") + ">" + name + "</option>";
  }).join("");
  if (params.get("from")) fromInput.value = params.get("from");
  if (params.get("to")) toInput.value = params.get("to");
  if (!fromInput.value || !toInput.value) {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() + 1);
    const end = new Date(today);
    end.setDate(today.getDate() + 3);
    if (!fromInput.value) fromInput.value = iso(start);
    if (!toInput.value) toInput.value = iso(end);
  }
  fromInput.min = iso(new Date());
  summary.innerHTML = "<strong>" + car.name + "</strong> · " + car.kind + " · " + yuan(car.price) + " / 天";
  form.hidden = false;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  error.textContent = "";
  const person = form.person.value.trim();
  const phone = form.phone.value.trim();
  const from = fromInput.value;
  const to = toInput.value;
  if (!person) {
    error.textContent = "写下取车人姓名";
    return;
  }
  if (!/^1\d{10}$/.test(phone)) {
    error.textContent = "手机号要是 11 位，并以 1 开头";
    return;
  }
  if (!from || !to || to <= from) {
    error.textContent = "还车日要晚于取车日";
    return;
  }
  const days = tripDays(from, to);
  const total = car.price * days;
  const order = "SD-" + String(Date.now()).slice(-4);
  document.getElementById("order-no").textContent = order;
  document.getElementById("order-summary").textContent =
    person + " · " + phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2") +
    " · " + citySelect.value + " · " + car.name +
    " · " + zhDate(from) + " 至 " + zhDate(to) +
    " · " + days + " 天 · " + yuan(total);
  form.hidden = true;
  summary.hidden = true;
  receipt.hidden = false;
});
