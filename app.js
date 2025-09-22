//Registrando o SW
if('serviceWorker' in navigator){
    navigator.serviceWorker.register("sw.js")
    .then(() => console.log("Service Worker registrado"))
    .catch(err => console.log("Erro no SW:", err));
}

//Cadastrando o livro
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formulario-livros');
    const lista = document.getElementById('livros-cadastrados');

    function addLivroNaTela(livro) {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${livro.nome}</strong> por <em>${livro.autor}</em><br>
            Páginas: ${livro.paginaAtual} / ${livro.paginas}<br>
            <p>${livro.review}</p>
        `;
        lista.appendChild(li);
    }
//Eecutando função ao enviar o formulario para mostrar o livro cadastrado
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const livro = {
            nome: document.getElementById('nome').value.trim(),
            autor: document.getElementById('autor').value.trim(),
            paginas: document.getElementById('paginas').value,
            paginaAtual: document.getElementById('paginaAtual').value,
            review: document.getElementById('review').value.trim()
        };

        addLivroNaTela(livro);
        form.reset();
    });
});
