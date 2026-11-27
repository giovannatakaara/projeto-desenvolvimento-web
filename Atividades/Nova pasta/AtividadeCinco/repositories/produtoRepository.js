const db = require('../data/database');

function listarTodos() {
    return db.prepare('SELECT * FROM produtos').all();
}

function buscarPorId(id) {
    return db.prepare('SELECT * FROM produtos WHERE id = ?').get(id);
}

function criar(nome, preco) {
    const resultado = db.prepare(
        'INSERT INTO produtos (nome, preco) VALUES (?, ?)'
    ).run(nome, preco);

    return buscarPorId(resultado.lastInsertRowid);
}

function atualizar(id, nome, preco) {
    db.prepare(
        'UPDATE produtos SET nome = ?, preco = ? WHERE id = ?'
    ).run(nome, preco, id);

    return buscarPorId(id);
}

function excluir(id) {
    return db.prepare(
        'DELETE FROM produtos WHERE id = ?'
    ).run(id);
}

module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    excluir
};