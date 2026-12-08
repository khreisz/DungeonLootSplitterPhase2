const lootArray = [];

const partySizeInput = document.getElementById("partySize");
const lootNameInput = document.getElementById("lootName");
const lootValueInput = document.getElementById("lootValue");
const lootQuantityInput = document.getElementById("lootQuantity");
const addLootBtn = document.getElementById("addLootBtn");
const splitLootBtn = document.getElementById("splitLootBtn");
const errorMessage = document.getElementById("errorMessage");

const noLootMessage = document.getElementById("noLootMessage");
const lootTable = document.getElementById("lootTable");
const lootRows = document.getElementById("lootRows");
const runningTotalRow = document.getElementById("runningTotalRow");
const totalLootDisplay = document.getElementById("totalLoot");

const splitResults = document.getElementById("splitResults");
const splitTotalDisplay = document.getElementById("splitTotal");
const lootPerMemberDisplay = document.getElementById("lootPerMember");

function addLoot() {
    const name = lootNameInput.value.trim();
    const value = Number(lootValueInput.value);
    const quantity = Number(lootQuantityInput.value);

    errorMessage.textContent = "";

    if (name === "") {
        errorMessage.textContent = "Please enter a loot name.";
        return;
    }
    if (isNaN(value) || value < 0) {
        errorMessage.textContent = "Value must be a valid nonnegative number.";
        return;
    }
    if (isNaN(quantity) || quantity < 1 || !Number.isInteger(quantity)) {
        errorMessage.textContent = "Quantity must be a whole number of at least 1.";
        return;
    }

    // Add to state using push
    lootArray.push({ name: name, value: value, quantity: quantity });
    
    // Clear inputs
    lootNameInput.value = "";
    lootValueInput.value = "";
    lootQuantityInput.value = "";
    lootNameInput.focus();

    updateUI();
}

function removeLoot(index) {
    // Remove item from state using splice
    lootArray.splice(index, 1);
    updateUI();
}

function updateUI() {
    // 1. Calculate totals
    let total = 0;
    for (let i = 0; i < lootArray.length; i++) {
        total += lootArray[i].value * lootArray[i].quantity;
    }

    // 2. Render loot list
    lootRows.innerHTML = "";
    if (lootArray.length === 0) {
        noLootMessage.classList.remove("hidden");
        lootTable.classList.add("hidden");
        runningTotalRow.classList.add("hidden");
    } else {
        noLootMessage.classList.add("hidden");
        lootTable.classList.remove("hidden");
        runningTotalRow.classList.remove("hidden");
        totalLootDisplay.textContent = total.toFixed(2);

        for (let i = 0; i < lootArray.length; i++) {
            let row = document.createElement("div");
            row.className = "loot-row";

            let nameCell = document.createElement("div");
            nameCell.className = "loot-cell";
            nameCell.innerText = lootArray[i].name;

            let valueCell = document.createElement("div");
            valueCell.className = "loot-cell";
            valueCell.innerText = lootArray[i].value.toFixed(2);

            let quantityCell = document.createElement("div");
            quantityCell.className = "loot-cell";
            quantityCell.innerText = lootArray[i].quantity;

            let actionCell = document.createElement("div");
            actionCell.className = "loot-cell loot-actions";

            let removeBtn = document.createElement("button");
            removeBtn.innerText = "Remove";
            removeBtn.addEventListener("click", function () {
                removeLoot(i);
            });

            actionCell.appendChild(removeBtn);
            row.appendChild(nameCell);
            row.appendChild(valueCell);
            row.appendChild(quantityCell);
            row.appendChild(actionCell);
            lootRows.appendChild(row);
        }
    }

    // 3. Calculate split
    const partySize = Number(partySizeInput.value);
    let validPartySize = false;

    if (!isNaN(partySize) && partySize >= 1 && Number.isInteger(partySize)) {
        validPartySize = true;
    }

    // 4. Enable/disable Split button
    if (lootArray.length > 0 && validPartySize) {
        splitLootBtn.disabled = false;
    } else {
        splitLootBtn.disabled = true;
    }

    // 5. Show/hide results
    if (validPartySize && lootArray.length > 0) {
        splitResults.classList.remove("hidden");
        splitTotalDisplay.textContent = total.toFixed(2);
        lootPerMemberDisplay.textContent = (total / partySize).toFixed(2);
    } else {
        splitResults.classList.add("hidden");
    }
}

// Event Listeners
addLootBtn.addEventListener("click", addLoot);
splitLootBtn.addEventListener("click", updateUI); 
partySizeInput.addEventListener("input", updateUI); 

// Initialize UI on page load
updateUI();