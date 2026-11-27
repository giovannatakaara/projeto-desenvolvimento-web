const service = require('../services/produtoService');

function listar(req, res) {
    res.json(service.listarProdutos());
}

function buscar(req, res) {
    try {
        const produto = service.buscarProduto(Number(req.params.id));
        res.json(produto);
    } catch (erro) {
        res.status(404).json({ mensagem: erro.message });
    }
}

function criar(req, res) {
    try {
        const { nome, preco } = req.body;
        const produto = service.cadastrarProduto(nome, preco);

        res.status(201).json(produto);
    } catch (erro) {
        res.status(400).json({ mensagem: erro.message });
    }
}

function atualizar(req, res) {
    try {
        const id = Number(req.params.id);
        const { nome, preco } = req.body;

        const produto = service.atualizarProduto(id, nome, preco);

        res.json(produto);
    } catch (erro) {
        const status = erro.message === 'Produto não encontrado.' ? 404 : 400;
        res.status(status).json({ mensagem: erro.message });
    }
}

function excluir(req, res) {
    try {
        const id = Number(req.params.id);
        const resultado = service.excluirProduto(id);

        res.json(resultado);
    } catch (erro) {
        res.status(404).json({ mensagem: erro.message });
    }
}

module.exports = {
    listar,
    buscar,
    criar,
    atualizar,
    excluir
};