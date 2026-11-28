const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");

if(filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.CDATA_SECTION_NODE.filter;
            filterButtons.forEach((btn) => {
                btn.setAttribute("aria-pressed", String(btn === button));
            });

            projectCards.forEach((card) => {
                const cardCategory = card.dataset.category;
                const shouldShow = selectedCategory ==="all" || cardCategory === selectedCategory;
                card.classList.toggle("is-hidden", !shouldShow);
            });
        });
    });
}

const contactForm = document.querySelector(".contact-form");

if(contactForm) {
    const nameInput = document.querySelector("#full-name");
    const emailInput = document.querySelector("#email-address");
    const messageInput = document.querySelector("#user-message");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const formStatus = document.querySelector("#form-status");

    function setFieldError(input, errorEl, message) {
        if(!input || !errorEl) return;
        if(message) {
            errorEl.textContent = message;
            errorEl.classList.add("visible");
            input.setAttribute("aria-invalid", "true");
        } else {
            errorEl.textContent = "";
            errorEl.classList.remove("visible");
            input.setAttribute("aria-invalid", "false");
        }
    }

    function validateName() {
        if(!nameInput) return true;
        if(nameInput.value.trim() === "") {
            setFieldError(nameInput, nameError, "Please enter your full name.");
            return false;
        }
        setFieldError(nameInput, nameError, "");
        return true;
    }

    function validateEmail() {
        if(!emailInput) return true;
        const trimmed = emailInput.value.trim();
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
        if(trimmed === "") {
            setFieldError(emailInput, emailError, "Please enter your email address.");
            return false;
        }
        if(!isValidEmail) {
            setFieldError(emailInput, emailError, "Please enter a valid email address.");
            return false;
        }
        setFieldError(emailInput, emailError, "");
        return true;
    }

    function validateMessage() {
        if(!messageInput) return true;
        if(messageInput.value.trim() === "") {
            setFieldError(messageInput, messageError, "Please enter your message.");
            return false;
        }
        setFieldError(messageInput, messageError, "");
        return true;
    }

    nameInput?.addEventListener("input", () => {
        if(formStatus) formStatus.textContent = "";
        validateName();
    });

    emailInput?.addEventListener("input", () => {
        if(formStatus) formStatus.textContent = "";
        validateEmail();
    });

    messageInput?.addEventListener("input", () => {
        if(formStatus) formStatus.textContent = "";
        validateMessage();
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if(formStatus) formStatus.textContent = "";
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if(!isNameValid) {
            nameInput?.focus();
            return;
        }
        if(!isEmailValid) {
            emailInput?.focus();
            return;
        }
        if(!isMessageValid) {
            messageInput?.focus();
            return;
        }

        if(formStatus) {
            formStatus.textContent = "Thank you! Your message passed validation (demo form nothing sent).";
        }
        contactForm.requestFullscreen();
    });
}

const loadGithubBtn = document.querySelector("#load-github-btn");
const githubProfileContainer = document.querySelector("#github-profile");

if(loadGithubBtn && githubProfileContainer) {
    loadGithubBtn.addEventListener("click", async () => {
        githubProfileContainer.textContent = "Loading GitHub profile...";

        try {
            const response = await fetch("https://api.github.com/users.adeines04");
            if(!response.ok) {
                throw new Error(`GitHub request failed (${response.status})`);
            }

            const data = await response.json();
            githubProfileContainer.innerHTML = "";
            const heading = document.createElement("h3");
            heading.textContent = data.name || data.login;
            const bio = document.createElement("p");
            bio.textContent = data.bio || "Web development student building projects on GitHub.";
            const repos = document.createElement("p");
            repos.textContent = `Public repositories: ${data.public_repos}`;

            githubProfileContainer.appendChild(heading);
            githubProfileContainer.appendChild(bio);
            githubProfileContainer.appendChild(repos);

        } catch(error) {
            githubProfileContainer.textContent = "Could not load GitHub profile right now. Please try again later.";
        }
    });
}