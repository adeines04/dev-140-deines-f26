const statusText = document.getElementById("statusText");
const updateTextBtn = document.getElementById("updateTextBtn");

let clickCount = 0;
updateTextBtn.addEventListener("click", () => {
    clickCount += 1;
    statusText.textContent = `Status: Button clicked ${clickCount} time(s)!`;
});

const liveInput = document.getElementById("liveInput");
const stylePreview = document.getElementById("stylePreview");

liveInput.addEventListener("input", (event) => {
    const typedValue = event.target.value;
    if(typedValue.trim().length > 0) {
        stylePreview.classList.add("active-typing");
        stylePreview.innerHTML = `Live preview text: <strong>${typedValue}</strong>`;
    } else {
        stylePreview.classList.remove("active-typing");
        stylePreview.innerHTML = "Live preview text: <em>Waiting for input...</em>";
    }
});

const itemInput = document.getElementById("itemInput");
const addItemBtn = document.getElementById("addItemBtn");
const dynamicList = document.getElementById("dynamicList");

function addListItem() {
    const newText = itemInput.value.trim();
    if(!newText) return;

    const listItem = document.createElement("li");
    listItem.className = "list-item";

    const itemLabel = document.createElement("span");
    itemLabel.textContent = newText;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Remove";
    deleteBtn.className = "remove-btn";
    deleteBtn.addEventListener("click", () => {
        listItem.remove();
    });

    listItem.appendChild(itemLabel);
    listItem.appendChild(deleteBtn);
    dynamicList.appendChild(listItem);
    itemInput.value = "";
    itemInput.focus();
}

addItemBtn.addEventListener("click", addListItem);
itemInput.addEventListener("keydown", (event) => {
    if(event.key === "Enter") {
        addListItem();
    }
});