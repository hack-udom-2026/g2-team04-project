const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (href === "#") {
      event.preventDefault();
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    navMenu.classList.remove("open");
    target.scrollIntoView({ behavior: "smooth" });
  });
});

function showModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalOverlay.classList.add("open");
}

function closeModal() {
  modalOverlay.classList.remove("open");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("trialButton").addEventListener("click", () => {
  showModal(
    "ขอบคุณที่สนใจทดลองเล่นฟรี!",
    "ระบบทดลองใช้งานฟรี 7 วันกำลังถูกพัฒนา ทีมงานจะติดต่อกลับโดยเร็ว (ข้อความนี้เป็นการแจ้งเตือนจำลอง)"
  );
});

document.querySelectorAll(".plan-button").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    showModal(
      "ยืนยันการสมัครแพ็กเกจ " + plan,
      "ระบบได้รับคำขอสมัครแพ็กเกจ " + plan + " เรียบร้อยแล้ว นี่เป็นข้อความจำลองระหว่างพัฒนาระบบสมาชิก"
    );
  });
});

document.getElementById("emailForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.getElementById("emailInput");
  const email = emailInput.value.trim();
  if (email === "" || !email.includes("@")) return;
  showModal(
    "ส่งตารางออกกำลังกายแล้ว!",
    "เราจะส่งตารางฝึก 7 วันสำหรับมือใหม่ไปที่ " + email + " ให้เร็วที่สุด (ข้อความจำลอง)"
  );
  emailInput.value = "";
});

const calcForm = document.getElementById("calcForm");
const resultCard = document.getElementById("resultCard");
const resultPlaceholder = document.getElementById("resultPlaceholder");

calcForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const gender = document.getElementById("gender").value;
  const age = Number(document.getElementById("age").value);
  const weight = Number(document.getElementById("weight").value);
  const heightCm = Number(document.getElementById("height").value);
  const activity = Number(document.getElementById("activity").value);

  if (!Number.isFinite(age) || age <= 0 || !Number.isFinite(weight) || weight <= 0 || !Number.isFinite(heightCm) || heightCm <= 0) return;

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const bmr = 10 * weight + 6.25 * heightCm - 5 * age + (gender === "male" ? 5 : -161);
  const tdee = bmr * activity;

  const info = getBmiInfo(bmi);

  document.getElementById("bmiValue").textContent = bmi.toFixed(1);
  document.getElementById("tdeeValue").textContent = Math.round(tdee).toLocaleString();
  document.getElementById("statusBar").className = "status-bar " + info.statusClass;
  document.getElementById("statusText").textContent = info.label;
  document.getElementById("adviceText").textContent = info.advice + " " + getCalorieTip(tdee, bmi);

  resultPlaceholder.hidden = true;
  resultCard.hidden = false;

  addItemToApi("คำนวณสุขภาพ: BMI " + bmi.toFixed(1) + " / TDEE " + Math.round(tdee) + " kcal/วัน").catch(() => {});
});

function getBmiInfo(bmi) {
  if (bmi < 18.5) {
    return {
      label: "ผอมเกินไป (ต่ำกว่า 18.5)",
      statusClass: "status-orange",
      advice: "น้ำหนักน้อยกว่าเกณฑ์ แนะนำโปรแกรมเวทเทรนนิ่ง 3 วัน/สัปดาห์ คู่กับอาหารโปรตีนสูง เพื่อสร้างกล้ามเนื้อและเพิ่มน้ำหนักให้พอดี",
    };
  }
  if (bmi < 23) {
    return {
      label: "สมส่วน (18.5 - 22.9)",
      statusClass: "status-green",
      advice: "เก่งมาก! รูปร่างอยู่ในเกณฑ์ปกติ แนะนำสลับเวทเทรนนิ่งกับคาร์ดิโอ 2-3 ครั้ง/สัปดาห์ เพื่อรักษาสมดุลและเพิ่มความแข็งแรง",
    };
  }
  if (bmi < 25) {
    return {
      label: "น้ำหนักเกิน (23.0 - 24.9)",
      statusClass: "status-yellow",
      advice: "เริ่มมีน้ำหนักเกินเกณฑ์ แนะนำคาร์ดิโอ HIIT 3 วัน/สัปดาห์ ควบคู่กับการคุมอาหาร เพื่อกลับเข้าเกณฑ์ปกติ",
    };
  }
  return {
    label: "อ้วน (25.0 ขึ้นไป)",
    statusClass: "status-red",
    advice: "อยู่ในเกณฑ์อ้วน แนะนำเริ่มจากคาร์ดิโอระดับปานกลางและโยคะเพื่อลดความเสี่ยงต่อข้อต่อ พร้อมคุมแคลอรีอย่างสม่ำเสมอ",
  };
}

function getCalorieTip(tdee, bmi) {
  if (bmi < 18.5) {
    return "ควรทานประมาณ " + Math.round(tdee + 300).toLocaleString() + " kcal/วัน เพื่อเพิ่มน้ำหนักอย่างถูกวิธี";
  }
  if (bmi < 23) {
    return "รักษาน้ำหนักโดยทานราว " + Math.round(tdee).toLocaleString() + " kcal/วัน";
  }
  return "หากต้องการลดน้ำหนัก ทานราว " + Math.round(tdee - 500).toLocaleString() + " kcal/วัน จะลดได้ประมาณ 0.5 กก./สัปดาห์";
}

const reviewForm = document.getElementById("reviewForm");
const reviewGrid = document.querySelector(".review-grid");

reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("reviewName");
  const ratingInput = document.getElementById("reviewRating");
  const textInput = document.getElementById("reviewText");

  const name = nameInput.value.trim();
  const rating = Number(ratingInput.value);
  const text = textInput.value.trim();

  if (name === "" || text === "" || rating < 1 || rating > 5) return;

  const card = document.createElement("article");
  card.className = "review-card";

  const stars = document.createElement("div");
  stars.className = "review-stars";
  stars.textContent = "★".repeat(rating);
  if (rating < 5) {
    const dim = document.createElement("span");
    dim.className = "dim-star";
    dim.textContent = "★".repeat(5 - rating);
    stars.appendChild(dim);
  }

  const reviewText = document.createElement("p");
  reviewText.className = "review-text";
  reviewText.textContent = '"' + text + '"';

  const person = document.createElement("div");
  person.className = "review-person";

  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = name.charAt(0);

  const info = document.createElement("div");
  const nameEl = document.createElement("p");
  nameEl.className = "review-name";
  nameEl.textContent = name;
  const planEl = document.createElement("p");
  planEl.className = "review-plan";
  planEl.textContent = "ผู้ใช้งานทั่วไป";

  info.appendChild(nameEl);
  info.appendChild(planEl);
  person.appendChild(avatar);
  person.appendChild(info);

  card.appendChild(stars);
  card.appendChild(reviewText);
  card.appendChild(person);

  reviewGrid.prepend(card);

  reviewForm.reset();
  card.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelectorAll(".btn-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".demo-card");
    if (!card) return;
    card.classList.toggle("paused");
    button.textContent = card.classList.contains("paused") ? "เล่นต่อ" : "หยุดชั่วคราว";
  });
});

const cameraBoxVideo = document.getElementById("cameraStream");
const foodPreviewImg = document.getElementById("foodPreview");
const cameraPlaceholder = document.getElementById("scannerPlaceholder");
const snapshotCanvas = document.getElementById("snapshotCanvas");
const startCameraBtn = document.getElementById("startCameraBtn");
const capturePhotoBtn = document.getElementById("capturePhotoBtn");
const foodFileInput = document.getElementById("foodFileInput");
const menuSelect = document.getElementById("menuSelect");
const qtyInput = document.getElementById("qtyInput");
const calcMealBtn = document.getElementById("calcMealBtn");
const mealResultBox = document.getElementById("mealResult");
const resName = document.getElementById("resName");
const resKcal = document.getElementById("resKcal");
const resPro = document.getElementById("resPro");
const resCarb = document.getElementById("resCarb");
const resFat = document.getElementById("resFat");
const logList = document.getElementById("logList");
const dailyTotal = document.getElementById("dailyTotal");
const clearLogBtn = document.getElementById("clearLogBtn");

const mealLogs = [];
let cameraStream = null;

function hideCameraElements() {
  cameraPlaceholder.classList.add("hidden");
  cameraBoxVideo.classList.remove("visible");
  foodPreviewImg.classList.remove("visible");
}

async function startCamera() {
  try {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
    }
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false,
    });
    hideCameraElements();
    cameraBoxVideo.srcObject = cameraStream;
    cameraBoxVideo.classList.add("visible");
  } catch (error) {
    showModal(
      "ไม่สามารถเปิดกล้องได้",
      "กรุณาอนุญาตสิทธิ์กล้อง และเปิดเว็บผ่าน https หรือ localhost แล้วลองอีกครั้ง"
    );
  }
}

function capturePhoto() {
  if (!cameraStream) {
    showModal("ยังไม่ได้เปิดกล้อง", "กรุณากดปุ่มเปิดกล้องก่อนถ่ายรูป");
    return;
  }
  if (cameraBoxVideo.videoWidth === 0) return;
  snapshotCanvas.width = cameraBoxVideo.videoWidth;
  snapshotCanvas.height = cameraBoxVideo.videoHeight;
  snapshotCanvas.getContext("2d").drawImage(cameraBoxVideo, 0, 0);
  hideCameraElements();
  foodPreviewImg.src = snapshotCanvas.toDataURL("image/png");
  foodPreviewImg.classList.add("visible");

  addItemToApi("ถ่ายรูปอาหาร").catch(() => {});
}

function renderMealLogs() {
  logList.innerHTML = "";
  if (mealLogs.length === 0) {
    const empty = document.createElement("li");
    empty.className = "log-empty";
    empty.textContent = "ยังไม่มีรายการอาหารที่บันทึกวันนี้";
    logList.appendChild(empty);
    dailyTotal.textContent = "0";
    return;
  }
  let total = 0;
  mealLogs.forEach((item) => {
    total += item.kcal;
    const li = document.createElement("li");
    li.className = "log-item";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = item.name;
    const kcalSpan = document.createElement("span");
    kcalSpan.className = "log-kcal";
    kcalSpan.textContent = item.kcal + " kcal";
    li.appendChild(nameSpan);
    li.appendChild(kcalSpan);
    logList.appendChild(li);
  });
  dailyTotal.textContent = total.toLocaleString();
}

startCameraBtn.addEventListener("click", () => {
  addItemToApi("เปิดกล้องสแกนอาหาร").catch(() => {});
  startCamera();
});
capturePhotoBtn.addEventListener("click", capturePhoto);

foodFileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  hideCameraElements();
  foodPreviewImg.src = URL.createObjectURL(file);
  foodPreviewImg.classList.add("visible");
});

calcMealBtn.addEventListener("click", () => {
  const option = menuSelect.options[menuSelect.selectedIndex];
  const [kcal, protein, carb, fat] = option.value.split("|").map(Number);
  const qty = Number(qtyInput.value);

  if (!Number.isFinite(qty) || qty <= 0) {
    showModal("จำนวนไม่ถูกต้อง", "กรุณากรอกจำนวนเป็นตัวเลขมากกว่า 0");
    return;
  }

  const round1 = (value) => Math.round(value * 10) / 10;
  const totalKcal = Math.round(kcal * qty);
  const name = option.textContent;

  resName.textContent = name;
  resKcal.textContent = totalKcal;
  resPro.textContent = round1(protein * qty) + " g";
  resCarb.textContent = round1(carb * qty) + " g";
  resFat.textContent = round1(fat * qty) + " g";
  mealResultBox.hidden = false;

  mealLogs.push({ name: name + " x" + qty, kcal: totalKcal });
  renderMealLogs();

  addItemToApi("คำนวณแคลอรี: " + name + " x" + qty + " = " + totalKcal + " kcal").catch(() => {});
});

clearLogBtn.addEventListener("click", () => {
  mealLogs.length = 0;
  renderMealLogs();
});

const filterButtons = document.querySelectorAll(".filter-btn");
const typeCards = document.querySelectorAll(".type-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    typeCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

const itemsList = document.getElementById("itemsList");

function renderItems(items) {
  itemsList.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("li");
    empty.className = "items-empty";
    empty.textContent = "ยังไม่มีรายการ";
    itemsList.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = item.done ? "item-row done" : "item-row";

    const title = document.createElement("span");
    title.className = "item-title";
    title.textContent = item.title;

    const status = document.createElement("span");
    status.className = "item-status";
    status.textContent = item.done ? "เสร็จแล้ว" : "ยังไม่เสร็จ";

    li.append(title, status);
    itemsList.appendChild(li);
  });
}

const itemForm = document.getElementById("itemForm");
const itemTitle = document.getElementById("itemTitle");

function loadItems() {
  fetch("/api/items")
    .then((response) => response.json())
    .then((items) => renderItems(items))
    .catch(() => {
      itemsList.innerHTML = "";
      const error = document.createElement("li");
      error.className = "items-empty";
      error.textContent = "โหลดรายการไม่สำเร็จ";
      itemsList.appendChild(error);
    });
}

function addItemToApi(title) {
  return fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title }),
  })
    .then((response) => {
      if (!response.ok) throw new Error("เพิ่มรายการไม่สำเร็จ");
      return response.json();
    })
    .then(() => loadItems());
}

itemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = itemTitle.value.trim();
  if (!title) return;

  addItemToApi(title)
    .then(() => {
      itemTitle.value = "";
    })
    .catch(() => showModal("เพิ่มรายการไม่สำเร็จ", "กรุณาลองใหม่อีกครั้ง"));
});

loadItems();
