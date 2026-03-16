
const sendBtn = document.getElementById("sendBtn")
const input = document.getElementById("userInput")
const chat = document.getElementById("chatArea")

sendBtn.addEventListener("click",sendMessage)

input.addEventListener("keypress",function(e){

if(e.key==="Enter"){

sendMessage()

}

})

function sendMessage(){

let text = input.value.trim()

if(text==="") return

addMessage(text,"user-message")

input.value=""

setTimeout(()=>{

let response = aiResponse(text)

addMessage(response,"bot-message")

},600)

}

function addMessage(message,className){

let div = document.createElement("div")

div.className = className

div.innerText = message

chat.appendChild(div)

chat.scrollTop = chat.scrollHeight

}

function aiResponse(message){

message = message.toLowerCase()


/* VALID TOPICS */

const topics = [

"budget",
"income",
"expense",
"savings",
"money",
"planner",
"dashboard",
"report",
"transaction",
"finance",
"category"

]


let valid = topics.some(word => message.includes(word))

if(!valid){

return "I can only answer questions related to the JehuLie Budget Planner. Please ask about budgets, expenses, income, or savings."

}


/* RESPONSES */

if(message.includes("budget")){

return "The budget planner helps you manage your income and expenses. You can set limits and track spending."

}

if(message.includes("expense")){

return "You can track expenses by adding transactions under expense categories."

}

if(message.includes("income")){

return "Income tracking allows you to record how much money you receive each month."

}

if(message.includes("dashboard")){

return "The dashboard shows your total income, expenses, and remaining balance."

}

if(message.includes("saving")){

return "Saving money becomes easier when you monitor your spending regularly."

}

if(message.includes("category")){

return "Categories help organize your spending like food, transport, bills, and entertainment."

}


return "You can manage finances by tracking income, expenses, and savings in the JehuLie Budget Planner."

}