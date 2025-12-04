//скрытие картинки через добавление атрибутов none/block в src img
const toggleImgBtn = document.getElementById("toggleImg");
const mainImg = document.querySelector("img")
  
toggleImgBtn.addEventListener("click", () => {
  if (mainImg.style.display === "none") {
    mainImg.style.display = "block";
    toggleImgBtn.textContent = "Скрыть картинку";
  } else {
    mainImg.style.display = "none";
    toggleImgBtn.textContent = "Показать картинку";
  }
});

//темная тема переключатель через скрытие атрибута dark в body
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

});

//add новое сообщение в список
const msgInput = document.getElementById("msgInput");
const addMsgBtn = document.getElementById("addMsg");
const messages = document.getElementById("messages");

addMsgBtn.addEventListener("click", () => {
  const div = document.createElement("div");
  div.textContent = msgInput.value;
  div.className = "msg";
  messages.appendChild(div);
  msgInput.value = "";
});