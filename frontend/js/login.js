// a mensagem de login inválido.
if (new URLSearchParams(location.search).has('erro')) {
    document.getElementById('login-mensagem').textContent = 'Usuário ou senha inválidos.';
}