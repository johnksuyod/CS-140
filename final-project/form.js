document.getElementById("myForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const firstName = document.getElementById("firstname").value;
  const lastName = document.getElementById("lastname").value;
  const email = document.getElementById("email").value;
  const suggestion = document.getElementById("suggestion").value;

  if (!firstName && !lastName) {
    alert("You need a name.");
    return;
  }

  if (!email) {
    alert("You need an email.");
    return;
  }

  const formData = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    suggestion: suggestion,
  };

  const xhr = new XMLHttpRequest();
  xhr.open("GET", "submit.json", true);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const response = JSON.parse(xhr.responseText);
      document.getElementById("message").innerHTML = response.message;
      document.getElementById("myForm").innerHTML = "";
    } else if (xhr.readyState === 4) {
      alert("Error submitting form.");
    }
  };

  xhr.send(JSON.stringify(formData));
  alert("Form Submitted");
  console.log(formData);
});
