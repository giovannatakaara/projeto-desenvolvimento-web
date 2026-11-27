const repository = require('../repositories/produtoRepository');

function listarProdutos() {
    return repository.listarTodos();
}

function buscarProduto(id) {
    const produto = repository.buscarPorId(id);

    if (!produto) {
        throw new Error('Produto não encontrado.');
    }

    return produto;
}

function validarDados(nome, preco) {
    if (typeof nome !== 'string' || nome.trim() === '') {
        throw new Error('O nome do produto não pode ser vazio.');
    }

    if (preco === undefined || preco === null || preco === '') {
        throw new Error('O preço deve ser um número válido.');
    }

    if (typeof preco !== 'number' || !Number.isFinite(preco)) {
        throw new Error('O preço deve ser um número válido.');
    }

    if (preco < 0) {
        throw new Error('O preço não pode ser negativo.');
    }
}

function cadastrarProduto(nome, preco) {
    validarDados(nome, preco);
    return repository.criar(nome.trim(), preco);
}

function atualizarProduto(id, nome, preco) {
    buscarProduto(id);
    validarDados(nome, preco);

    return repository.atualizar(id, nome.trim(), preco);
}

function excluirProduto(id) {
    buscarProduto(id);
    repository.excluir(id);

    return { mensagem: 'Produto excluído com sucesso' };
}

module.exports = {
    listarProdutos,
    buscarProduto,
    cadastrarProduto,
    atualizarProduto,
    excluirProduto
};