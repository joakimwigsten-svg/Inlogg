const USERNAME = 'test';
const PASSWORD = '1234';

const app = document.getElementById('app');

function renderLogin() {
    app.innerHTML = '';
    
    const h2 = document.createElement('h2');
    h2.textContent = 'Logga in';

    const form = document.createElement('form');
    form.id = 'loginform';


    const usernameInput = document.createElement('input');
    usernameInput.type = 'text';
    usernameInput.id = 'username';
    usernameInput.name = 'username';
    usernameInput.placeholder = 'Användarnamn';
    usernameInput.required = true;

    const passwordInput = document.createElement('input');  
    passwordInput.type = 'password';
    passwordInput.id = 'password';
    passwordInput.name = 'password';
    passwordInput.placeholder = 'Lösenord';
    passwordInput.required = true;
    
    const button = document.createElement('button');
    button.type = 'submit';
    button.textContent = 'Logga in';

    form.appendChild(usernameInput);
    form.appendChild(passwordInput);
    form.appendChild(button); 
    
    app.appendChild(h2);
    app.appendChild(form);

    form.addEventListener('submit', handleLogin); 

}

function renderWelcome(name) {
    app.innerHTML = '';
    
    const div = document.createElement('div');
    div.className = 'welcome';

    const h2 = document.createElement('h2');
    h2.textContent = `Välkommen, ${name}!`;

    const p = document.createElement('p');
    p.textContent = 'Du har loggat in framgångsrikt.';
    
    const button = document.createElement('button');
    button.textContent = 'Logga ut';
    button.addEventListener('click', renderLogin);

    div.appendChild(h2);
    div.appendChild(p);
    div.appendChild(button);

    app.appendChild(div);

    button.addEventListener('click', renderLogin);

}

function renderError(message) {
    app.innerHTML = '';

    const div = document.createElement('div');
    div.className = 'error';

    const h2 = document.createElement('h2');
    h2.textContent = 'Fel lösenord eller användarnamn';

    const p = document.createElement('p');
    p.textContent = 'Var god försök igen.';

    const button = document.createElement('button');
    button.id = 'backbutton';
    button.textContent = 'Försök igen';

    div.appendChild(h2);
    div.appendChild(p);
    div.appendChild(button);

    app.appendChild(div);

    button.addEventListener('click', renderLogin);
}

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === USERNAME && password === PASSWORD) {
        renderWelcome(username);
    } else {
        renderError();
    }
}

renderLogin();
