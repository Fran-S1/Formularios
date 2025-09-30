document.getElementById('loginForm').addEventListener('submit', function(enviar) {
    enviar.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if(username && password) {
        alert('🎮 LOADING GAME...\nWELCOME ' + username.toUpperCase() + '!');
        // Aquí puedes agregar tu lógica de login
        // Por ejemplo: enviar datos a un servidor, validar credenciales, etc.
    }
});