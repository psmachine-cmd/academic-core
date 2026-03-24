function validateForm() {
  let name = document.getElementById("fullName").value;
  let email = document.getElementById("email").value;
  let program = document.getElementById("program").value;

  if (name === "" || email === "" || program === "") {
    alert("Please fill all fields!");
    return false;
  }

  alert("Application submitted successfully!");
  return true;
}
function showMessage() {
  alert("You have selected this course!");
}
document.getElementById("welcome").innerText =
  "Welcome to Summit Crest University Portal!";
