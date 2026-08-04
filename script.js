var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

var links = navLinks.querySelectorAll("a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

var copyBtn = document.getElementById("copyBtn");
var emailText = document.getElementById("emailText").textContent;

copyBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(emailText).then(function () {
    copyBtn.textContent = "복사됨!";
    setTimeout(function () {
      copyBtn.textContent = "복사";
    }, 1500);
  }).catch(function () {
    copyBtn.textContent = "복사 실패";
    setTimeout(function () {
      copyBtn.textContent = "복사";
    }, 1500);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
