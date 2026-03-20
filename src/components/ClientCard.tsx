import styles from "./Card.module.css";
import { Client } from "../types/client";

type Props = {
  client: Client;
  title: string;
  describes: string;
};

export default function ClientCard({ client }: Props) {
  return (
    <div className={styles.clienteCard}>
      <h3>Nome: {client.nome}</h3>
      <p>Email: {client.email}</p>
      <p>cidade: {client.cidade}</p>
      <p>Numero: {client.numero}</p>
    </div>
  );
}
