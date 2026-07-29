const title = document.getElementById("title");
const username = document.getElementById("username");
const loginBtn = document.getElementById("loginBtn");
const form = document.getElementById("form");
const loading = document.getElementById("loading");

loginBtn.addEventListener("click", function () {

    form.style.display = "none";

    loading.style.display = "block";

    setTimeout(function () {

        loading.style.display = "none";

        title.textContent = "Hello " + username.value;

    }, 5000);

});