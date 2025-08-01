const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const confirmation = document.querySelector("#confirmation"); // Lấy phần tử h3 cần ẩn

yesBtn.addEventListener("click", () => {
  question.innerHTML = "Cảm ơn bạn nhìu"; // Sử dụng thẻ <br> để thêm dòng mới
  gif.src = "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWM1ajh1aDJoazgzMWd0dGZ4YnVmaWxlYnY4ZHpwZnh6dTY0bGVoMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/iCM6GqQTImr8RgdIXV/giphy.gif";
  confirmation.style.display = "none"; // Ẩn phần tử h3 khi nhấn vào nút "Đúng rồi"
});

noBtn.addEventListener("mouseover", () => {
  const noBtnRect = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - noBtnRect.width;
  const maxY = window.innerHeight - noBtnRect.height;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});