const buttons = document.querySelectorAll(".link-button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("clicked");

    setTimeout(() => {
      button.classList.remove("clicked");
    }, 700);
  });
});
