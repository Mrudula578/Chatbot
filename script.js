function sendMessage() {
  const input = document.getElementById('userInput');
  const msg = input.value.trim();
  if (msg === '') return;

  addMessage('user', msg);
  botReply(msg);
  input.value = '';
}

function sendQuickQuestion(question) {
  addMessage('user', question);
  botReply(question);
}

function addMessage(sender, text) {
  const chatBox = document.getElementById('chat-box');
  const msgDiv = document.createElement('div');
  msgDiv.className = sender;
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(msg) {
  let reply = "Hmm... Let me check that for you.";

  if (msg.toLowerCase().includes('return')) reply = "You can return artworks within 7 days if undamaged.";
  else if (msg.toLowerCase().includes('custom')) reply = "Yes! You can request custom art from selected artists.";
  else if (msg.toLowerCase().includes('artist')) reply = "Each artwork has the artist's name on the product page.";

  addMessage('bot', reply);
}

function handleFileUpload() {
  const file = document.getElementById('fileInput').files[0];
  if (file) {
    addMessage('user', `📁 You uploaded: ${file.name}`);
    addMessage('bot', "Thanks! We'll review this artwork and help you with your query soon.");
  }
}
