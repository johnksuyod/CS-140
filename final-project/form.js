document.getElementById("myForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (!name) {
    alert("You need a name.");
    return;
  }


  if (!email) {
    alert("You need an email.");
    return;
  }


  const formData = {
    name: name,
    email: email,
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
