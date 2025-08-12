let burger = document.querySelector(".burgerButton");

let nav = document.querySelector(".navBar");

burger.onclick = () => {
  nav.classList.toggle("active");
  burger.classList.toggle("active");
};

// 回到頂端
window.onscroll = () => {
  if (window.scrollY > 50) {
    document.querySelector("#scrollTop").classList.add("gotop");
  } else {
    document.querySelector("#scrollTop").classList.remove("gotop");
  }
};
