let data = JSON.parse(localStorage.getItem("data")) || [];

load();

function add(){

    let name = document.getElementById("name").value;
    let amount = Number(document.getElementById("amount").value);

    if(name == "" || amount == "") return;

    data.push({name, amount});

    save();
    load();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}

function del(i){
    data.splice(i,1);
    save();
    load();
}

function load(){

    let income = 0;
    let expense = 0;

    let list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach((item,i) => {

        if(item.amount >= 0) income += item.amount;
        else expense += item.amount;

        list.innerHTML += `
        <li>
            <span class="${item.amount >= 0 ? 'income' : 'expense'}">
                ${item.name} (${item.amount})
            </span>

            <button onclick="del(${i})">X</button>
        </li>`;
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income + expense;

    localStorage.setItem("data", JSON.stringify(data));
}

function save(){
    localStorage.setItem("data", JSON.stringify(data));
}