const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const roleInput = document.getElementById("role");
const postInput = document.getElementById("post-id");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const roleError = document.getElementById("role-error");
const postError = document.getElementById("post-error");
const apiResult = document.getElementById("api-result");

nameInput.addEventListener("input", () => {
    nameError.textContent = "";
});

emailInput.addEventListener("input", () => {
    emailError.textContent = "";
});

roleInput.addEventListener("input", () => {
    roleError.textContent = "";
});

postInput.addEventListener("input", () => {
    postError.textContent = "";
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    nameError.textContent = "";
    emailError.textContent = "";
    roleError.textContent = "";
    postError.textContent = "";

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const roleVal = roleInput.value.trim();
    const postVal = postInput.value.trim();

    if(!nameVal) {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    if(!emailVal) {
        emailError.textContent = "Please enter your email address.";
        isValid = false;
    } else if(!emailVal.includes("@") || !emailVal.includes(".")) {
        emailError.textContent = "Please enter a valid email address containing @ and .";
        isValid = false;
    }

    if(!roleVal) {
        roleError.textContent = "Please select a role.";
        isValid = false;
    }

    const postNum = Number(postVal);
    if(!postVal) {
        postError.textContent = "Please enter a post ID between 1 and 10.";
        isValid = false;
    } else if(!Number.isInteger(postNum) || postNum < 1 || postNum > 10) {
        postError.textContent = "Post ID must be a whole number from 1 to 10.";
        isValid = false;
    }

    if(!isValid) {
        apiResult.textContent = "";
        return;
    }
    
    apiResult.textContent = "Loading API data . . .";
    fetch(`https://jsonplaceholder.typicode.com/posts/${postNum}`)
    .then((response) => {
        if(!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
    })
    .then((data) => {
        apiResult.innerHTML = `
        <strong>Submitted for ${nameVal} (${roleVal})</strong>
        <p>Post #${data.id}: <strong>${data.title}</strong></p>
        <p>${data.body}</p>
        `;
    })
    .catch((err) => {
        apiResult.textContent = `Could not load API data (${err.message}). Please try again.`;
    });
});