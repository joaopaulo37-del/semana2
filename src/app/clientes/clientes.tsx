import ClientCard from "@/src/components/ClientCard";
import { clients } from "@/src/data/client";

export default function Clientes() {
  return (
    <div>
      {clients.map((item) => (
        <ClientCard key={item.id} client={item} />
      ))}
    </div>
  );
}
