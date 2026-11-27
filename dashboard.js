function renderWorkspace(role) {
  const isFarmer = role === "farmer";
  document.getElementById("roleBadge").textContent = isFarmer ? "Farmer workspace" : "Business vendor workspace";
  document.getElementById("accountType").textContent = isFarmer ? "Farmer" : "Business Vendor";
  document.getElementById("dashRoleTag").textContent = isFarmer ? "FARMER DASHBOARD" : "BUSINESS VENDOR DASHBOARD";
  document.getElementById("dashTitle").textContent = isFarmer ? "Your produce could open new doors." : "Find the right sourcing conversation.";
  document.getElementById("dashDescription").textContent = isFarmer
    ? "Prepare your crop availability, expected quantity, and harvest timeline before contacting our team."
    : "Prepare your product requirements, destination market, and expected volume before contacting our team.";
  document.getElementById("nextTitle").textContent = isFarmer ? "Share your produce availability" : "Tell us what you need to source";
  document.getElementById("nextText").textContent = isFarmer
    ? "Let us know your banana variety, available quantity, location, and expected harvest date."
    : "Tell us the banana grade, quantity, packaging expectations, and destination country.";
}
const role = new URLSearchParams(location.search).get("role");
renderWorkspace(role === "vendor" ? "vendor" : "farmer");
