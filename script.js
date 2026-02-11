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