const loginBtn = document.getElementById("login-btn");
const alarmBtn = document.getElementById("alarm-btn");
const counterBtn = document.getElementById("counter-btn");
const donationBtn = document.getElementById("donation-btn");


loginBtn.addEventListener("click", () => {
if (loginBtn.textContent === "Login") {
loginBtn.textContent = "Log out";
} else {
loginBtn.textContent = "Login";
}
});


  alarmBtn.addEventListener("click", () => {
    const mensaje = "¡El Capybara necesita tu donacion!";
    alert(mensaje); 
  });


counterBtn.addEventListener("click", () => {
let texto = counterBtn.textContent;
let numero = parseInt(texto);
numero++;
counterBtn.textContent = `${numero} ⬆️`;
});


donationBtn.addEventListener("click", () => {
donationBtn.style.display = "none";
});
