
(function () {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ----- Floating button -----
  var btn = document.createElement("button");
  btn.id = "back-to-top";
  btn.type = "button";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = "&uarr; Top";
  document.body.appendChild(btn);

  // Show the floating button only after scrolling down 300px
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", scrollToTop);


  var footer = document.querySelector("footer");
  if (footer) {
    var footBtn = document.createElement("button");
    footBtn.type = "button";
    footBtn.className = "footer-top-btn";
    footBtn.innerHTML = "&uarr; Back to top";
    footer.appendChild(footBtn);

    footBtn.addEventListener("click", scrollToTop);
  }
})();
