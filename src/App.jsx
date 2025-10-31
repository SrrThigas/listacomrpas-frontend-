import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [itens, setItens] = useState([]);
  const [modo, setModo] = useState("listar"); // listar | remover | editar
  const [mostrarModal, setMostrarModal] = useState(false);
  const [mostrarPerfil, setMostrarPerfil] = useState(false);
  const [mostrarBemVindo, setMostrarBemVindo] = useState(false);

  // campos para novo item
  const [novoItem, setNovoItem] = useState({
    nome: "",
    descricao: "",
    preco: "",
    quantidade: "",
  });

  // campos de usuário
  const [usuario, setUsuario] = useState({
    nome: "",
    email: "",
    senha: "",
  });

  // busca inicial
  useEffect(() => {
    fetch("http://localhost:3000/lista")
      .then((res) => res.json())
      .then((data) => setItens(data))
      .catch(() => console.log("Falha ao buscar itens."));
  }, []);

  // adicionar item
  const adicionarItem = async () => {
    if (!novoItem.nome.trim()) return;

    const res = await fetch("http://localhost:3000/lista", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoItem),
    });

    const data = await res.json();
    setItens([...itens, data]);
    setNovoItem({ nome: "", descricao: "", preco: "", quantidade: "" });
    setMostrarModal(false);
  };

  // remover item
  const removerItem = async (id) => {
    await fetch(`http://localhost:3000/lista/${id}`, {
      method: "DELETE",
    });
    setItens(itens.filter((i) => i.id !== id));
  };

  // editar item
  const editarItem = async (id, campo, valor) => {
    const atualizado = itens.map((i) =>
      i.id === id ? { ...i, [campo]: valor } : i
    );
    setItens(atualizado);

    await fetch(`http://localhost:3000/lista/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(atualizado.find((i) => i.id === id)),
    });
  };

  return (
    <div className="app">
      {/* Perfil */}
      <div className="topo">
        <div className="perfil" onClick={() => setMostrarPerfil(true)}>
          👤
        </div>
        <h1>Lista de Compras</h1>
      </div>

      {/* Botões principais */}
      <div className="botoes">
        <button onClick={() => setMostrarModal(true)}>Adicionar</button>
        <button onClick={() => setModo("listar")}>Listar</button>
        <button onClick={() => setModo("editar")}>Editar</button>
        <button onClick={() => setModo("remover")}>Remover</button>
      </div>

      {/* Lista */}
      <div className="lista-container">
        {itens.length === 0 ? (
          <p className="nenhum">Nenhum item adicionado.</p>
        ) : (
          <ul className="lista">
            {itens.map((item) => (
              <li key={item.id}>
                {modo === "remover" && (
                  <input
                    type="checkbox"
                    onChange={(e) => e.target.checked && removerItem(item.id)}
                  />
                )}
                <div className="info-item">
                  <strong>{item.nome}</strong>
                  <p>{item.descricao}</p>
                  <span>
                    💰 R$ {item.preco} | 🧮 {item.quantidade} unid.
                  </span>
                </div>
                {modo === "editar" && (
                  <div className="menu-editar">
                    <button
                      className="trespontos"
                      onClick={() =>
                        editarItem(
                          item.id,
                          "nome",
                          prompt("Novo nome:", item.nome) || item.nome
                        )
                      }
                    >
                      ⋮
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modal de adicionar */}
      {mostrarModal && (
        <div className="modal-fundo">
          <div className="modal">
            <h2>Adicionar novo item</h2>
            <input
              type="text"
              placeholder="Nome"
              value={novoItem.nome}
              onChange={(e) =>
                setNovoItem({ ...novoItem, nome: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Descrição"
              value={novoItem.descricao}
              onChange={(e) =>
                setNovoItem({ ...novoItem, descricao: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Preço"
              value={novoItem.preco}
              onChange={(e) =>
                setNovoItem({ ...novoItem, preco: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Quantidade"
              value={novoItem.quantidade}
              onChange={(e) =>
                setNovoItem({ ...novoItem, quantidade: e.target.value })
              }
            />

            <div className="botoes-modal">
              <button onClick={adicionarItem}>Confirmar</button>
              <button onClick={() => setMostrarModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de perfil */}
      {mostrarPerfil && (
        <div className="modal-fundo">
          <div className="modal perfil-modal">
            <button className="fechar" onClick={() => setMostrarPerfil(false)}>
              ✖
            </button>
            <h2>Perfil do Usuário</h2>
            <input
              type="text"
              placeholder="Nome de usuário"
              value={usuario.nome}
              onChange={(e) =>
                setUsuario({ ...usuario, nome: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="E-mail"
              value={usuario.email}
              onChange={(e) =>
                setUsuario({ ...usuario, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Senha"
              value={usuario.senha}
              onChange={(e) =>
                setUsuario({ ...usuario, senha: e.target.value })
              }
            />
            <div className="botoes-modal">
              <button onClick={() => setMostrarBemVindo(true)}>
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tela de bem-vindo */}
      {mostrarBemVindo && (
        <div className="bemvindo">
          <div className="mensagem">
            <h2>Bem-vindo, {usuario.nome || "usuário"}!</h2>
            <button onClick={() => setMostrarBemVindo(false)}>✖</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
