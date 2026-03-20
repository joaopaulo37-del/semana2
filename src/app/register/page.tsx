"use client";

import { useState } from "react";
import { clients } from "../../data/client"; // Seus dados iniciais
import { useEffect } from "react";
import styles from "./Style.module.scss";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cidade, setCidade] = useState("");
  const [numero, setNumero] = useState("");
  const [lista, setLista] = useState(clients);

  useEffect(() => {
    const dadosCliente = localStorage.getItem("meus_clientes");

    if (dadosCliente) {
      const listaConvertida = JSON.parse(dadosCliente);
      setLista(listaConvertida);
    }
  }, []);

  const Save = () => {
    if (email === "" || nome === "") {
      alert("Campos obrigatórios: Nome e Email!");
      return;
    }

    const novoCliente = {
      id: Math.random(),
      nome: nome,
      email: email,
      cidade: cidade,
      numero: Number(numero),
    };

    const listaAtualizada = [...lista, novoCliente];

    setLista(listaAtualizada);

    localStorage.setItem("meus_clientes", JSON.stringify(listaAtualizada));

    alert("Cadastro com sucesso!");

    setNome("");
    setEmail("");
    setCidade("");
    setNumero("");
  };

  return (
    <div className={styles.pagina}>
      <h2>Cadastro de Clientes</h2>

      <div className={styles.grupoCampo}>
        <p>Nome</p>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>
      <div className={styles.grupoCampo}>
        <p>Email</p>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={styles.grupoCampo}>
        <p>Cidade</p>
        <input
          type="text"
          placeholder="Cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
        />
      </div>
      <div className={styles.grupoCampo}>
        <p>Número</p>
        <input
          type="text"
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />
      </div>
      <br />
      <br />
      <button className={styles.botaoSalvar} onClick={Save}>
        SALVAR
      </button>
    </div>
  );
}
