const title = document.getElementById("title");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const search = document.getElementById("search");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const saving = document.getElementById("saving");

const budgetBar = document.getElementById("budgetBar");
const clearAll = document.getElementById("clearAll");
const darkBtn = document.getElementById("darkBtn");
const todayDate = document.getElementById("todayDate");

const icons = {
    "💼 Salary":"💼",
    "🍔 Food":"🍔",
    "🛍 Shopping":"🛍",
    "🚗 Travel":"🚗",
    "🎬 Entertainment":"🎬",
    "🏥 Medical":"🏥",
    "📚 Education":"📚"
};

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

const today = new Date();

todayDate.innerHTML =
today.toLocaleDateString("en-IN",{
day:"numeric",
month:"long",
year:"numeric"
});

function saveData(){

localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);

}

function updateSummary(){

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {

        if(item.type === "Income"){
            totalIncome += Number(item.amount);
        }else{
            totalExpense += Number(item.amount);
        }

    });

    // Animate values
    animateValue(income, totalIncome);
    animateValue(expense, totalExpense);
    animateValue(balance, totalIncome - totalExpense);
    animateValue(saving, totalIncome - totalExpense);

    // Budget Progress
    let percent = 0;

    if(totalIncome > 0){

        percent = ((totalIncome - totalExpense) / totalIncome) * 100;

        if(percent < 0) percent = 0;
        if(percent > 100) percent = 100;

    }

    budgetBar.style.width = percent + "%";
    budgetBar.innerHTML = Math.round(percent) + "%";

    // Total Transactions Card
    const totalCount = document.getElementById("totalCount");

    if(totalCount){
        totalCount.innerHTML = transactions.length;
    }

    // Statistics
    const total = totalIncome + totalExpense;

    if(total > 0){

        const incomePercent = document.getElementById("incomePercent");
        const expensePercent = document.getElementById("expensePercent");
        const savingPercent = document.getElementById("savingPercent");

        if(incomePercent){
            incomePercent.innerHTML =
            Math.round((totalIncome / total) * 100) + "%";
        }

        if(expensePercent){
            expensePercent.innerHTML =
            Math.round((totalExpense / total) * 100) + "%";
        }

        if(savingPercent){
            savingPercent.innerHTML =
            Math.round(((totalIncome - totalExpense) / totalIncome) * 100) + "%";
        }

    }else{

        const incomePercent = document.getElementById("incomePercent");
        const expensePercent = document.getElementById("expensePercent");
        const savingPercent = document.getElementById("savingPercent");

        if(incomePercent) incomePercent.innerHTML = "0%";
        if(expensePercent) expensePercent.innerHTML = "0%";
        if(savingPercent) savingPercent.innerHTML = "0%";

    }

}








function displayTransactions(data){

list.innerHTML="";

if(data.length===0){

list.innerHTML=`

<div class="text-center p-5">

<h2>💸</h2>

<h4>No Transactions Yet</h4>

<p>Add your first transaction.</p>

</div>

`;

return;

}

data.forEach((item,index)=>{

list.innerHTML +=`

<div class="transaction-card">

<div class="left">

<div class="icon">

${icons[item.category] || "💰"}

</div>

<div>

<h5>${item.title}</h5>

<p>${item.category}</p>

<small>${item.type}</small>

</div>

</div>

<div>

<h4>

₹${item.amount}

</h4>

<button
class="delete-btn"
onclick="deleteTransaction(${index})">

Delete

</button>

</div>

</div>

`;

});

}

function deleteTransaction(index){

transactions.splice(index,1);

saveData();

updateSummary();
document.getElementById("totalCount").innerHTML=
transactions.length;

displayTransactions(transactions);

toast("Transaction Deleted");

}



addBtn.addEventListener("click",()=>{

    if(title.value.trim()==="" || amount.value===""){
    
    alert("Please fill all fields.");
    
    return;
    
    }
    
    const transaction={
    
    title:title.value,
    
    amount:Number(amount.value),
    
    type:type.value,
    
    category:category.value
    
    };
    
    transactions.push(transaction);
    
    saveData();
    
    updateSummary();
    
    displayTransactions(transactions);
    
    title.value="";
    amount.value="";
    type.value="Income";
    category.value="💼 Salary";
    
    toast("Transaction Added Successfully 🎉");
    
    });
    
    search.addEventListener("keyup",()=>{
    
    const value=search.value.toLowerCase();
    
    const filtered=transactions.filter(item=>
    
    item.title.toLowerCase().includes(value) ||
    
    item.category.toLowerCase().includes(value)
    
    );
    
    displayTransactions(filtered);
    
    });
    
    clearAll.addEventListener("click",()=>{
    
    if(confirm("Delete all transactions?")){
    
    transactions=[];
    
    saveData();
    
    updateSummary();
    
    displayTransactions(transactions);
    
    }
    
    });
    
    darkBtn.addEventListener("click",()=>{
    
    document.body.classList.toggle("dark");
    
    if(document.body.classList.contains("dark")){
    
    darkBtn.innerHTML="☀️";
    
    }else{
    
    darkBtn.innerHTML="🌙";
    
    }
    
    });
    
    updateSummary();
    
    displayTransactions(transactions);



    const exportBtn = document.createElement("button");

exportBtn.innerHTML = "📤 Export CSV";

exportBtn.className = "btn btn-success mt-3";

document.querySelector(".card-box:last-of-type .d-flex").appendChild(exportBtn);

exportBtn.addEventListener("click",()=>{

let csv="Title,Category,Type,Amount\n";

transactions.forEach(item=>{

csv+=`${item.title},${item.category},${item.type},${item.amount}\n`;

});

const blob=new Blob([csv],{type:"text/csv"});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="transactions.csv";

a.click();

});


function toast(message){

    const div=document.createElement("div");
    
    div.innerHTML=message;
    
    div.style.position="fixed";
    
    div.style.top="20px";
    
    div.style.right="20px";
    
    div.style.background="#22c55e";
    
    div.style.color="white";
    
    div.style.padding="15px 25px";
    
    div.style.borderRadius="12px";
    
    div.style.zIndex="9999";
    
    div.style.boxShadow="0 10px 25px rgba(0,0,0,.2)";
    
    document.body.appendChild(div);
    
    setTimeout(()=>{
    
    div.remove();
    
    },2500);
    
    }



    const greetings=[

        "Welcome Back 👋",
        
        "Have a Great Day 🌞",
        
        "Track Every Rupee 💰",
        
        "Save More Spend Smart 📈",
        
        "You're Doing Great ⭐"
        
        ];
        
        document.getElementById("welcomeText").innerHTML=
        
        greetings[Math.floor(Math.random()*greetings.length)];


        function updateClock(){

            const now=new Date();
            
            document.getElementById("clock").innerHTML=
            
            now.toLocaleTimeString();
            
            }
            
            setInterval(updateClock,1000);
            
            updateClock();

