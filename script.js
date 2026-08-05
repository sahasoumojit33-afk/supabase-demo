// Firebase Configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Connect to Realtime Database
const database = firebase.database().ref();

// Get HTML elements
const allMessages = document.getElementById("all-messages");
const usernameElem = document.getElementById("username");
const emailElem = document.getElementById("email");
const messageElem = document.getElementById("message");
const sendBtn = document.getElementById("send-btn");

// Send button
sendBtn.onclick = updateDB;

// Add message to Firebase
function updateDB(event) {
    event.preventDefault();

    const username = usernameElem.value.trim();
    const email = emailElem.value.trim();
    const message = messageElem.value.trim();

    if (username === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    const data = {
        USERNAME: username,
        EMAIL: email,
        MESSAGE: message
    };

    database.push(data);

    usernameElem.value = "";
    emailElem.value = "";
    messageElem.value = "";
}

// Listen for new messages
database.on("child_added", addMessageToBoard);

// Display messages
function addMessageToBoard(rowData) {

    const data = rowData.val();

    const singleMessage = makeSingleMessageHTML(
        data.USERNAME,
        data.EMAIL,
        data.MESSAGE
    );

    allMessages.append(singleMessage);
    allMessages.scrollTop = allMessages.scrollHeight;
}

// Create HTML for one message
function makeSingleMessageHTML(usernameText, emailText, messageText) {

    const parentDiv = document.createElement("div");
    parentDiv.className = "single-message";

    const usernameP = document.createElement("p");
    usernameP.className = "single-message-username";
    usernameP.innerText = usernameText + " (" + emailText + "):";

    const messageP = document.createElement("p");
    messageP.innerText = messageText;

    parentDiv.append(usernameP);
    parentDiv.append(messageP);

    return parentDiv;
}