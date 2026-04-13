let transactions = [];

let addButtonEl = document.getElementById("addButton");
let balanceEl = document.getElementById("balance");

let bal = 0;

// 🔹 LOAD DATA ON PAGE START
window.addEventListener("load", function () {

    let storedData = localStorage.getItem("transactions");

    if (storedData) {
        transactions = JSON.parse(storedData);

        transactions.forEach(function(item) {
            addRow(item);
            bal += item.amount;
        });

        balanceEl.textContent = bal + " Rs";
    }
});


// 🔹 ADD BUTTON
addButtonEl.addEventListener("click", function() {

    let descriptionEl = document.getElementById("description");
    let amountEl = document.getElementById("amount");
    let categoryEl = document.getElementById("category");
    let dateEl = document.getElementById("date");

    let descErrorEl = document.getElementById("descError");
    let amountErrorEl = document.getElementById("amountError");
    let categoryErrorEl = document.getElementById("categoryError");
    let dateErrorEl = document.getElementById("dateError");

    // 🔹 CLEAR ERRORS
    descErrorEl.textContent = "";
    amountErrorEl.textContent = "";
    categoryErrorEl.textContent = "";
    dateErrorEl.textContent = "";

    let isValid = true;

    // 🔹 VALIDATION
    if (descriptionEl.value === "") {
        descErrorEl.textContent = "Please enter description";
        isValid = false;
    }

    if (amountEl.value === "") {
        amountErrorEl.textContent = "Please enter amount";
        isValid = false;
    } else if (isNaN(amountEl.value)) {
        amountErrorEl.textContent = "Enter valid number";
        isValid = false;
    } else if (amountEl.value == 0) {
        amountErrorEl.textContent = "Amount cannot be zero";
        isValid = false;
    }

    if (categoryEl.value === "") {
        categoryErrorEl.textContent = "Select category";
        isValid = false;
    }

    if (dateEl.value === "") {
        dateErrorEl.textContent = "Select date";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // 🔹 CREATE DATA
    let amount = parseInt(amountEl.value);

    let transaction = {
        description: descriptionEl.value,
        amount: amount,
        category: categoryEl.value,
        date: dateEl.value
    };

    // 🔹 STORE
    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // 🔹 UI UPDATE
    addRow(transaction);

    // 🔹 BALANCE UPDATE
    bal += amount;
    balanceEl.textContent = bal + " Rs";

    // 🔹 CLEAR INPUTS
    descriptionEl.value = "";
    amountEl.value = "";
    categoryEl.value = "";
    dateEl.value = "";
});


// 🔹 FUNCTION TO ADD ROW
function addRow(item) {

    let tableBody = document.getElementById("tableBody");

    // remove "No Transactions Yet"
    let noTransactionEl = document.getElementById("noTransaction");
    if (noTransactionEl) {
        noTransactionEl.parentElement.remove();
    }

    let row = document.createElement("tr");

    let descTd = document.createElement("td");
    descTd.textContent = item.description;

    let amountTd = document.createElement("td");
    amountTd.textContent = item.amount;

    let categoryTd = document.createElement("td");
    categoryTd.textContent = item.category;

    let dateTd = document.createElement("td");
    dateTd.textContent = item.date;

    let actionTd = document.createElement("td");

    // 🔥 DELETE BUTTON
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        tableBody.removeChild(row);

        bal -= item.amount;
        balanceEl.textContent = bal + " Rs";

        // remove from array
        transactions = transactions.filter(t => t !== item);

        // update storage
        localStorage.setItem("transactions", JSON.stringify(transactions));

        // show empty message
        if (tableBody.children.length === 0) {
            let emptyRow = document.createElement("tr");
            let emptyTd = document.createElement("td");
            emptyTd.textContent = "No Transactions Yet";
            emptyTd.colSpan = 5;
            emptyTd.id = "noTransaction";
            emptyRow.appendChild(emptyTd);
            tableBody.appendChild(emptyRow);
        }
    });


    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.addEventListener("click", function () {

        if (editBtn.textContent === "Edit") {

            descTd.innerHTML = `<input type="text" value="${descTd.textContent}">`;
            amountTd.innerHTML = `<input type="number" value="${amountTd.textContent}">`;

            categoryTd.innerHTML = `
                <select>
                    <option ${categoryTd.textContent==="Food"?"selected":""}>Food</option>
                    <option ${categoryTd.textContent==="Transport"?"selected":""}>Transport</option>
                    <option ${categoryTd.textContent==="Shopping"?"selected":""}>Shopping</option>
                    <option ${categoryTd.textContent==="Salary"?"selected":""}>Salary</option>
                </select>
            `;

            dateTd.innerHTML = `<input type="date" value="${dateTd.textContent}">`;

            editBtn.textContent = "Save";
        } 
        
        else {

            let newDesc = descTd.querySelector("input").value;
            let newAmount = parseInt(amountTd.querySelector("input").value);
            let newCategory = categoryTd.querySelector("select").value;
            let newDate = dateTd.querySelector("input").value;

            // 🔥 update balance
            bal -= item.amount;
            bal += newAmount;
            balanceEl.textContent = bal + " Rs";

            // 🔥 update object
            item.description = newDesc;
            item.amount = newAmount;
            item.category = newCategory;
            item.date = newDate;

            // 🔥 update UI
            descTd.textContent = newDesc;
            amountTd.textContent = newAmount;
            categoryTd.textContent = newCategory;
            dateTd.textContent = newDate;

            // 🔥 SAVE to localStorage
            localStorage.setItem("transactions", JSON.stringify(transactions));

            editBtn.textContent = "Edit";
        }

    });


    actionTd.appendChild(editBtn);
    actionTd.appendChild(deleteBtn);

    row.appendChild(descTd);
    row.appendChild(amountTd);
    row.appendChild(categoryTd);
    row.appendChild(dateTd);
    row.appendChild(actionTd);

    tableBody.appendChild(row);
}