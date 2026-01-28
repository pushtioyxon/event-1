// const clickBtn = document.querySelector("#click-btn");
// //! 2-usul
// clickBtn.onclick = function()
// {
//   console.log("123");
// }
// //! 3- usul
// clickBtn.addEventListener("mousemove", () => {
//   console.log("123")
// })
// const incrementBtn = document.getElementById("increment-btn");
// const decrementBtn = document.getElementById("decrement-btn");
// const counter = document.getElementById("counter");
// counter.style.color = "yellow";
// function isYellow() {
//   counter.style.color = number == 0 && "yellow";
// }
// let number = 0;
// // inc
// incrementBtn.addEventListener("click", () => {
//   if (number >= 10) {
//     incrementBtn.disabled = true;
//     return;
//   }
//   number++;
//   console.log(number);

//   counter.style.color = number > 0 && "green";
//   isYellow();
//   counter.textContent = number;
// });
// // dec
// decrementBtn.addEventListener("click", () => {
//   if (number > -10) {
//     number--;
//   } else {
//     decrementBtn.disabled = true;
//     return;
//   }

//   console.log(number);
//   counter.style.color = number < 0 && "red";
//   isYellow();
//   counter.textContent = number;
// });
const button = document.querySelectorAll("button");

button.forEach((btn, num) => {
  btn.addEventListener("click", () => {
    for (let i = 0; i <= button.length; i++) {
      if (i === num) {
        button[i].classList.add("active-btn");
      } else {
        button[i].classList.remove("active-btn");
      }
    }
  });
});
// const buttons = document.querySelectorAll(".button");

// buttons.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     buttons.forEach(b => b.classList.remove("active-btn"));
//     btn.classList.add("active-btn");
//   });
// });
