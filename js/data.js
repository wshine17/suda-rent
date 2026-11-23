const CARS = [
  {
    id: "model3",
    name: "特斯拉 Model 3",
    kind: "电动",
    body: "轿车",
    seats: 5,
    price: 399,
    cities: ["上海", "杭州", "深圳"],
    note: "充满电大约能跑 500 公里",
    featured: true,
  },
  {
    id: "camry",
    name: "丰田凯美瑞",
    kind: "燃油",
    body: "轿车",
    seats: 5,
    price: 289,
    cities: ["上海", "成都", "深圳"],
    note: "后排宽，适合一家出门",
    featured: false,
  },
  {
    id: "crv",
    name: "本田 CR-V",
    kind: "燃油",
    body: "SUV",
    seats: 5,
    price: 339,
    cities: ["杭州", "成都", "深圳"],
    note: "后备箱放得下两只大箱子",
    featured: true,
  },
  {
    id: "seal",
    name: "比亚迪海豹",
    kind: "电动",
    body: "轿车",
    seats: 5,
    price: 359,
    cities: ["上海", "杭州", "成都"],
    note: "城区电费比油费低",
    featured: false,
  },
  {
    id: "lavida",
    name: "大众朗逸",
    kind: "燃油",
    body: "轿车",
    seats: 5,
    price: 169,
    cities: ["上海", "杭州", "成都", "深圳"],
    note: "代步最便宜的一辆",
    featured: true,
  },
  {
    id: "l6",
    name: "理想 L6",
    kind: "增程",
    body: "SUV",
    seats: 5,
    price: 529,
    cities: ["上海", "成都"],
    note: "出远门不用专门找充电桩",
    featured: false,
  },
];

function zhDate(iso) {
  if (!iso) return "";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return Number(parts[1]) + "月" + Number(parts[2]) + "日";
}

function tripDays(from, to) {
  if (!from || !to) return 1;
  const ms = new Date(to + "T00:00:00") - new Date(from + "T00:00:00");
  const days = Math.round(ms / 86400000);
  return days > 0 ? days : 1;
}

function yuan(amount) {
  return "¥" + amount;
}

function carSvg(body) {
  const roof = body === "SUV" ? "M28 40 H48 L62 22 H118 L132 40 H158" : "M24 42 H46 L62 28 H112 L128 42 H160";
  return (
    '<svg viewBox="0 0 180 70" aria-hidden="true">' +
    '<path d="' + roof + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<circle cx="58" cy="48" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
    '<circle cx="132" cy="48" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
    "</svg>"
  );
}
