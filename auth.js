const get = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
let selectedRole = query.get("role") === "vendor" ? "vendor" : "farmer";
const roleChoices = document.querySelectorAll(".role-choice");

function setMode(mode) {
  const isSignup = mode === "signup";
  get("signupTab").classList.toggle("active", isSignup);
  get("loginTab").classList.toggle("active", !isSignup);
  get("signupFields").classList.toggle("hidden", !isSignup);

  for (const field of get("signupFields").querySelectorAll("input, select")) {
    field.disabled = !isSignup;
  }

  get("formTitle").textContent = isSignup ? "Preview signup" : "Preview sign-in";
  get("formSubtitle").textContent = isSignup
    ? "Choose a role and use sample details to preview the signup form."
    : "Choose a role and use a sample email to preview the sign-in form.";
}

function setRole(role) {
  selectedRole = role;
  for (const choice of roleChoices) {
    const isSelected = choice.dataset.role === role;
    choice.classList.toggle("selected", isSelected);
    choice.setAttribute("aria-pressed", String(isSelected));
  }
}

get("signupTab").addEventListener("click", () => setMode("signup"));
get("loginTab").addEventListener("click", () => setMode("login"));
for (const choice of roleChoices) {
  choice.addEventListener("click", () => setRole(choice.dataset.role));
}

get("authForm").addEventListener("submit", (event) => {
  event.preventDefault();
  location.href = "dashboard.html?role=" + selectedRole;
});

setMode(query.get("mode") === "login" ? "login" : "signup");
setRole(selectedRole);
