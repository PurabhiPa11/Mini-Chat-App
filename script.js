function sendMessage() {
    const input = document.getElementById("messageInput");
    const chatBox = document.getElementById("chatBox");

    let message = input.value.trim();
    if (message === "") return;

    // USER MESSAGE
    let userMsg = document.createElement("div");
    userMsg.classList.add("message", "user");
    userMsg.innerText = message;
    chatBox.appendChild(userMsg);

    input.value = "";

    // BOT REPLY (after delay)
    setTimeout(() => {
        let botReply = getBotResponse(message);

        let botMsg = document.createElement("div");
        botMsg.classList.add("message");
        botMsg.innerText = botReply;

        chatBox.appendChild(botMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);

    chatBox.scrollTop = chatBox.scrollHeight;
}

//  SIMPLE BOT LOGIC
function getBotResponse(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
        return "Hi there! ";
    } 
    else if (msg.includes("how are you")) {
        return "I'm just code, but I'm doing great ";
    } 
    else if (msg.includes("name")) {
        return "I'm your chat bot ";
    } 
    else if (msg.includes("bye")) {
        return "Goodbye! ";
    } 
    else {
        return "I don't understand that yet ";
    }
}

// ENTER KEY SUPPORT
document.getElementById("messageInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});