function login() {

  let username =
      document.getElementById("username").value;

  let password =
      document.getElementById("password").value;

  if(username === "" || password === "") {

    alert("Please fill all fields");

  }
  else {

    localStorage.setItem("user", username);

    window.location.href = "notes.html";
  }
}