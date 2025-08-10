// BASE DE DATOS SIMULADA
const users = {
  ana: "1234",
  juan: "abcd"
};

const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const messageBox = document.getElementById('message');

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = 'msg ' + (type === 'ok' ? 'ok' : 'err');
  messageBox.style.display = 'block';
}

function clearMessage() {
  messageBox.style.display = 'none';
  messageBox.textContent = '';
  messageBox.className = 'msg';
}

form.addEventListener('submit', function (e) {
  e.preventDefault(); // evitar envío real
  clearMessage();

  const user = usernameInput.value.trim();
  const pass = passwordInput.value;

  if (!user || !pass) {
    showMessage('Por favor completa usuario y contraseña.', 'err');
    return;
  }

  if (!Object.prototype.hasOwnProperty.call(users, user)) {
    showMessage('Usuario no existe.', 'err');
    return;
  }

  if (users[user] !== pass) {
    showMessage('Contraseña incorrecta.', 'err');
    return;
  }

  showMessage(`Inicio de sesión correcto. ¡Bienvenido/a, ${user}!`, 'ok');
});

[usernameInput, passwordInput].forEach(inp => {
  inp.addEventListener('input', () => {
    if (messageBox.style.display === 'block') clearMessage();
  });
});
