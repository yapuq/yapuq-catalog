var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tg && tg.expand) tg.expand();

var ITEMS = [
  {
    id: 1,
    title: "15 звезд • Gift",
    desc: "Подарок на аккаунт по вашему @username. Подходит для быстрой проверки доставки.",
    price: 29
  },
  {
    id: 2,
    title: "25 звезд • Gift",
    desc: "Отправка подарком по вашему @username.",
    price: 49
  },
  {
    id: 3,
    title: "100 звезд • Direct",
    desc: "Прямое пополнение баланса по вашему @username для канала, бота или профиля.",
    price: 189
  }
];

var selected = {};
var catalogEl = document.getElementById("catalog");
var countEl = document.getElementById("cart-count");
var sumEl = document.getElementById("cart-sum");
var checkoutBtn = document.getElementById("checkout-btn");
var payBtn = document.getElementById("pay-btn");

function render() {
catalogEl.innerHTML = "";

for (var i = 0; i < ITEMS.length; i++) {
var item = ITEMS[i];
var active = Boolean(selected[item.id]);

var card = document.createElement("div");
card.className = "card";

var top = document.createElement("div");
var title = document.createElement("h2");
title.className = "card-title";
title.textContent = item.title;

var desc = document.createElement("p");
desc.className = "card-desc";
desc.textContent = item.desc;

top.appendChild(title);
top.appendChild(desc);

var bottom = document.createElement("div");
bottom.className = "card-bottom";

var price = document.createElement("span");
price.className = "price";
price.textContent = item.price + " ₽";

var btn = document.createElement("button");
btn.className = active ? "btn active" : "btn";
btn.setAttribute("data-id", String(item.id));
btn.textContent = active ? "Выбрано" : "Выбрать";

bottom.appendChild(price);
bottom.appendChild(btn);

card.appendChild(top);
card.appendChild(bottom);
catalogEl.appendChild(card);
}

updateBar();
}

function updateBar() {
var count = 0;
var sum = 0;
for (var id in selected) {
if (Object.prototype.hasOwnProperty.call(selected, id)) {
count += 1;
sum += selected[id].price;
}
}
countEl.textContent = "Выбрано: " + count;
sumEl.textContent = sum + " ₽";
checkoutBtn.disabled = count === 0;
payBtn.disabled = count === 0;
}

catalogEl.addEventListener("click", function (e) {
var target = e.target;
var btn = target && target.closest ? target.closest("button[data-id]") : null;
if (!btn) return;

var id = Number(btn.getAttribute("data-id"));
var item = null;
for (var i = 0; i < ITEMS.length; i++) {
if (ITEMS[i].id === id) {
item = ITEMS[i];
break;
}
}
if (!item) return;

if (selected[id]) delete selected[id];
else selected[id] = item;
render();
});

checkoutBtn.addEventListener("click", function () {
var list = [];
var total = 0;
for (var id in selected) {
if (Object.prototype.hasOwnProperty.call(selected, id)) {
list.push(selected[id]);
total += selected[id].price;
}
}

if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
tg.sendData(JSON.stringify({ items: list, total: total }));
} else {
var lines = [];
for (var i = 0; i < list.length; i++) {
lines.push("• " + list[i].title + " — " + list[i].price + " ₽");
}
alert("Выбрано:\n" + lines.join("\n"));
}
});

render();
function openCardModal(list, total) {
  var oldModal = document.getElementById("card-pay-modal");
  if (oldModal) oldModal.remove();

  var cardNumber = "2204 3212 2399 9046";
  var sbpPhone = "+7 (960) 490-30-57";
  var bankName = "Озон-Банк";

  var overlay = document.createElement("div");
  overlay.id = "card-pay-modal";
  overlay.className = "modal-backdrop";

  var box = document.createElement("div");
  box.className = "modal-box";

  var title = document.createElement("h3");
  title.className = "modal-title";
  title.textContent = "Перевод на карту (" + total + " ₽)";

  var info = document.createElement("p");
  info.className = "modal-list";
  var packagesText = list.length
    ? list.map(function (item) { return item.title; }).join(", ")
    : "не выбран";

  info.textContent =
    bankName +
    " • Карта: " +
    cardNumber +
    " • СБП: " +
    sbpPhone +
    "\nКогда отправите деньги по этим реквизитам, жмите «Я оплатил» и скиньте PDF-чек о переводе. В подписи к файлу обязательно укажите, какой пакет вы взяли: " +
    packagesText +
    ".";

  var copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn";
  copyBtn.textContent = "Скопировать карту";

  var doneBtn = document.createElement("button");
  doneBtn.type = "button";
  doneBtn.className = "btn-primary";
  doneBtn.textContent = "Я оплатил";

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn";
  closeBtn.textContent = "Закрыть";

  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cardNumber.replace(/\s+/g, ""));
    }
    copyBtn.textContent = "Скопировано";
  });

  doneBtn.addEventListener("click", function () {
box.innerHTML = "";

var stepTitle = document.createElement("h3");
stepTitle.className = "modal-title";
stepTitle.textContent = "Загрузка чека (" + total + " ₽)";

var stepDesc = document.createElement("p");
stepDesc.className = "modal-list";
stepDesc.textContent =
  "Прикрепите PDF-чек перевода, добавьте описание и укажите, какой пакет услуг вы купили.";

var fileLabel = document.createElement("label");
fileLabel.className = "modal-label";
fileLabel.textContent = "PDF-чек перевода";

var fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "application/pdf,.pdf";
fileInput.className = "modal-input";

var descLabel = document.createElement("label");
descLabel.className = "modal-label";
descLabel.textContent = "Описание к чеку";

var descInput = document.createElement("textarea");
descInput.className = "modal-input modal-textarea";
descInput.placeholder = "Например: перевод по СБП, мой @username";

var pkgLabel = document.createElement("label");
pkgLabel.className = "modal-label";
pkgLabel.textContent = "Какой пакет вы купили";

var pkgInput = document.createElement("input");
pkgInput.type = "text";
pkgInput.className = "modal-input";
pkgInput.value = packagesText === "не выбран" ? "" : packagesText;
pkgInput.placeholder = "Например: 100 звезд • Direct";

var statusEl = document.createElement("p");
statusEl.className = "modal-list";

var sendBtn = document.createElement("button");
sendBtn.type = "button";
sendBtn.className = "btn-primary";
sendBtn.textContent = "Отправить чек";

var backCloseBtn = document.createElement("button");
backCloseBtn.type = "button";
backCloseBtn.className = "btn";
backCloseBtn.textContent = "Закрыть";

sendBtn.addEventListener("click", function () {
  var file = fileInput.files && fileInput.files[0];
  var descVal = descInput.value.trim();
  var pkgVal = pkgInput.value.trim();

  if (!file) {
    statusEl.textContent = "Сначала выберите PDF-файл с чеком.";
    return;
  }
  var isPdf =
    file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (!isPdf) {
    statusEl.textContent = "Нужен файл именно в формате PDF.";
    return;
  }
  if (!pkgVal) {
    statusEl.textContent = "Укажите, какой пакет вы купили.";
    return;
  }

  var payload = {
    action: "receipt_submitted",
    items: list,
    total: total,
    purchased_package: pkgVal,
    description: descVal,
    file_name: file.name,
    file_size: file.size
  };

  if (tg && tg.sendData) {
    tg.sendData(JSON.stringify(payload));
  }

  statusEl.textContent =
    "Данные зафиксированы: файл «" +
    file.name +
    "», пакет: " +
    pkgVal +
    ". Теперь отправьте сам PDF-файл в чат с ботом или менеджером.";
  sendBtn.disabled = true;
});

backCloseBtn.addEventListener("click", function () {
  overlay.remove();
});

var stepActions = document.createElement("div");
stepActions.className = "modal-actions";
stepActions.appendChild(sendBtn);
stepActions.appendChild(backCloseBtn);

box.appendChild(stepTitle);
box.appendChild(stepDesc);
box.appendChild(fileLabel);
box.appendChild(fileInput);
box.appendChild(descLabel);
box.appendChild(descInput);
box.appendChild(pkgLabel);
box.appendChild(pkgInput);
box.appendChild(statusEl);
box.appendChild(stepActions);
});
  closeBtn.addEventListener("click", function () {
    overlay.remove();
  });

  var actions = document.createElement("div");
  actions.className = "modal-actions";
  actions.appendChild(copyBtn);
  actions.appendChild(doneBtn);
  actions.appendChild(closeBtn);

  box.appendChild(title);
  box.appendChild(info);
  box.appendChild(actions);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

payBtn.addEventListener("click", function () {
  var list = [];
  var total = 0;
  for (var id in selected) {
    if (Object.prototype.hasOwnProperty.call(selected, id)) {
      list.push(selected[id]);
      total += selected[id].price;
    }
  }
  openCardModal(list, total);
});