document.getElementById('form-cadastro').addEventListener('submit', function(event) {
    // Impede o comportamento padrão do formulário de recarregar a página
    event.preventDefault();

    // Captura os valores digitados nos inputs
    const nome = document.getElementById('nome').value;
    const matricula = document.getElementById('matricula').value;

    // Seleciona o corpo da tabela onde os alunos serão listados
    const tabelaCorpo = document.getElementById('tabela-alunos').querySelector('tbody');

    // Cria uma nova linha (tr) para a tabela
    const novaLinha = document.createElement('tr');

    // Preenche a linha com as células (td) contendo os dados do aluno
    novaLinha.innerHTML = `
        <td>${matricula}</td>
        <td>${nome}</td>
    `;

    // Adiciona a nova linha ao final da tabela
    tabelaCorpo.appendChild(novaLinha);

    // Limpa o formulário para o próximo cadastro
    document.getElementById('form-cadastro').reset();
    document.getElementById('nome').focus();
});