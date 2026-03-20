"use client";

import { useState, useEffect } from "react"; // 1. Importe os dois juntos
import Navbar from "../components/navbar";
import ClientCard from "../components/ClientCard";
import { clients } from "../data/client";
import styles from "../components/Card.module.css";

export default function Home() {
  const [lista, setLista] = useState(clients);
  const [buscar, setBuscar] = useState("");

  useEffect(() => {
    const dadosCliente = localStorage.getItem("meus_clientes");
    if (dadosCliente) {
      const listaConvertida = JSON.parse(dadosCliente);
      setLista(listaConvertida);
    }
  }, []);

  const clientesFiltrados = lista.filter((cliente) =>
    cliente.nome.toLowerCase().includes(buscar.toLowerCase()),
  );

  return (
    <div>
      <Navbar />
      <input
        type="text"
        placeholder="Buscar cliente..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

      <div className={styles.cardsContainer}>
        {clientesFiltrados.map((cliente) => (
          <ClientCard key={cliente.id} client={cliente} />
        ))}
      </div>

      {clientesFiltrados.length === 0 && <p>Nenhum cliente encontrado</p>}
    </div>
  );
}
