/* FORM VALIDATION */
document.getElementById("applicationForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("fullName").value;
  const id = document.getElementById("idNumber").value;
  const gender = document.getElementById("gender").value;

  if (name === "" || id === "" || gender === "") {
    alert("Please fill in all required fields.");
    return;
  }

  alert("Application submitted successfully!");
});

/* DROPDOWN EVENT */
document.getElementById("statusFilter")?.addEventListener("change", function () {
  alert("Status selected: " + this.value);
});

/* CHECK APPLICATION STATUS */

function checkStatus() {
  const input = document.getElementById("applicationId").value;
  const result = document.getElementById("statusResult");
  const displayId = document.getElementById("displayId");

  if (input === "") {
    alert("Please enter your Application ID");
    return;
  }

  displayId.textContent = input;
  result.style.display = "block";
}
