const chatBox = document.getElementById("chatBox");
const professorInput = document.getElementById("professorInput");
const sendBtn = document.getElementById("sendBtn");

// Predefined replies based on professor's input
const predefinedReplies = {
  hai: "Hello, professor! How can I assist you today?",
  hello: "Hi, professor! What can I do for you?",
  "how are you": "I'm just a bot, but I'm here to help!",
  "what is the assignment": "The assignment is about implementing sorting algorithms, professor.",
  "when is the deadline": "The deadline for the assignment is next Monday.",
  "thank you": "You're welcome, professor!"
};

// Fallback reply if input doesn't match predefined ones
const fallbackReply = "I'm sorry, I didn't understand that. Could you please rephrase?";

// Function to append messages to the chat box
function appendMessage(sender, message) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender === "professor" ? "professor-message" : "student-message");
  messageDiv.textContent = message;
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to the latest message
}

// Event listener for the send button
sendBtn.addEventListener("click", () => {
  const professorMessage = professorInput.value.trim().toLowerCase();
  if (professorMessage) {
    // Add professor's message to the chat
    appendMessage("professor", professorMessage);
    professorInput.value = "";

    // Generate a student reply
    const studentReply = predefinedReplies[professorMessage] || fallbackReply;

    // Reply after a delay
    setTimeout(() => {
      appendMessage("student", studentReply);
    }, 1000); // 1-second delay
  }
});

// Press Enter to send a message
professorInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    sendBtn.click();
  }
});
