 
const formulario = document.getElementById('formularioContato');
const mensagemSucesso = document.getElementById('mensagemSucesso');
    
const input = document.getElementById("produtoInput");
const botao = document.getElementById("adicionarBtn");
const botaoRemover = document.getElementById("removerBtn");
const inputRemover = document.getElementById("removerProdutoInput");
const ul = document.getElementById("listaProdutos");

let produtos = [];

function renderizarProdutos() {
  ul.innerHTML = "";

  produtos.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

botao.addEventListener("click", function () {
  const descricao = input.value;

  if (descricao !== "") {
    produtos.push(descricao);

    renderizarProdutos();

    input.value = "";
    input.focus();
  }
});

botaoRemover.addEventListener("click", () => {
  const remover = inputRemover.value;

  const listaFiltrada = produtos.filter((item) => item !== remover);
  produtos = listaFiltrada;

  renderizarProdutos();

  inputRemover.value = "";

});

    formulario.addEventListener('submit', function(evento) {
        evento.preventDefault();

        
        let mensagem = 'Mensagem enviada com sucesso! Logo entraremos em contato.<br><br>';
        
        if (produtos.length > 0) {
            mensagem = mensagem + 'Produto(s) selecionado(s): ' + produtos.join(', ');
        } else {
            mensagem = mensagem + 'Nenhum produto foi selecionado.';
        }
        
        mensagemSucesso.innerHTML = mensagem;
    });