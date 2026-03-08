const baseURL = "http://localhost:8080/api/auth";

function register(){

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;
const role = document.getElementById("role").value;

fetch(baseURL + "/register", {

method: "POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
name: name,
email: email,
password: password,
role: role
})

})
.then(response => response.text())
.then(data => {

alert("Response: " + data);

})
.catch(error => console.error(error));

}


function login(){

const email = document.getElementById("loginEmail").value;
const password = document.getElementById("loginPassword").value;

fetch(baseURL + "/login", {

method: "POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
email: email,
password: password
})

})
.then(response => response.text())
.then(data => {

alert("Login Response: " + data);

})
.catch(error => console.error(error));

}