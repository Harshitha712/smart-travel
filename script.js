/* =========================
   LOGIN FUNCTION
========================= */
function login() {
  let username = document.getElementById("username").value;
  let role = document.getElementById("role").value;

  if (username === "") {
    alert("Please enter username");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("role", role);

  // Redirect based on role
  if (role === "User") {
    window.location.href = "user.html";
  } else {
    window.location.href = "agent.html";
  }
}

/* =========================
   USER: REQUEST TRAVEL
========================= */
function requestTravel() {
  let source = document.getElementById("source").value;
  let destination = document.getElementById("destination").value;

  if (source === "" || destination === "") {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("source", source);
  localStorage.setItem("destination", destination);
  localStorage.setItem("status", "Pending");

  document.getElementById("status").innerText = "Pending";
}

/* =========================
   AGENT ACTIONS
========================= */
function acceptRequest() {
  localStorage.setItem("status", "Accepted");
  alert("Request Accepted");
  loadAgentData();
}

function completeRequest() {
  localStorage.setItem("status", "Completed");
  alert("Travel Completed");
  loadAgentData();
}

/* =========================
   LOAD DATA ON PAGE LOAD
========================= */
window.onload = function () {
  let role = localStorage.getItem("role");
  let username = localStorage.getItem("username");

  // USER DASHBOARD
  if (role === "User" && document.getElementById("status")) {
    let status = localStorage.getItem("status") || "No request submitted";
    document.getElementById("status").innerText = status;
  }

  // AGENT DASHBOARD
  if (role === "Agent" && document.getElementById("request")) {
    loadAgentData();
  }

  // Welcome message (optional)
  let welcome = document.getElementById("welcome");
  if (welcome && username) {
    welcome.innerText = "Welcome, " + username;
  }
};

/* =========================
   LOAD AGENT DATA
========================= */
function loadAgentData() {
  let source = localStorage.getItem("source");
  let destination = localStorage.getItem("destination");
  let status = localStorage.getItem("status");

  let requestDiv = document.getElementById("request");

  if (!source || !destination) {
    requestDiv.innerText = "No travel requests available";
    return;
  }

  requestDiv.innerHTML =
    "<b>Source:</b> " + source +
    "<br><b>Destination:</b> " + destination +
    "<br><b>Status:</b> " + status;
}

/* =========================
   LOGOUT FUNCTION (OPTIONAL)
========================= */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
