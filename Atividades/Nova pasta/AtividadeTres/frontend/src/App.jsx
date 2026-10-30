
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [mensagem, setMensagem] = useState("");

  const enderecoAPI = "http://localhost:3000/api/produtos";

  async function buscarProdutos() {
    try {
      const resposta = await fetch(enderecoAPI);

      if (!resposta.ok) {
        throw new Error("Não foi possível buscar os produtos.");
      }

      const dados = await resposta.json();
      setProdutos(dados);
    } catch (erro) {
      setMensagem("Erro ao carregar os produtos.");
    }
  }

  useEffect(() => {
    buscarProdutos();
  }, []);

  async function cadastrarProduto(evento) {
    evento.preventDefault();

    try {
      const resposta = await fetch(enderecoAPI, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nome: nome,
          preco: Number(preco)
        })
      });

      if (!resposta.ok) {
        throw new Error("Erro ao cadastrar.");
      }

      setNome("");
      setPreco("");
      setMensagem("Produto cadastrado com sucesso!");
      buscarProdutos();
    } catch (erro) {
      setMensagem("Não foi possível cadastrar o produto.");
    }
  }

  async function excluirProduto(id) {
    try {
      const resposta = await fetch(`${enderecoAPI}/${id}`, {
        method: "DELETE"
      });

      if (!resposta.ok) {
        throw new Error("Erro ao excluir.");
      }

      setMensagem("Produto excluído com sucesso!");
      buscarProdutos();
    } catch (erro) {
      setMensagem("Não foi possível excluir o produto.");
    }
  }

  return (
    <div className="container">
      <h1>Cadastro de Produtos</h1>

      <form onSubmit={cadastrarProduto}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(evento) => setPreco(evento.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <button type="submit">Cadastrar produto</button>
      </form>

      {mensagem && <p>{mensagem}</p>}

      <h2>Produtos cadastrados</h2>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        <ul>
          {produtos.map((produto) => (
            <li key={produto.id}>
              <span>
  ID: {produto.id} | {produto.nome} - R$ {Number(produto.preco).toFixed(2)}
</span>

              <button onClick={() => excluirProduto(produto.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
