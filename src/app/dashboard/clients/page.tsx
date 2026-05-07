"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  // Charger les clients
  const fetchClients = async () => {
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });

    console.log("FETCH DATA:", data);
    console.log("FETCH ERROR:", error);

    if (!error && data) {
      setClients(data);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Ajouter client
  const addClient = async () => {
    if (!form.name) {
      alert("Nom obligatoire");
      return;
    }

    const { data, error } = await supabase
      .from("clients")
      .insert([
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          address: form.address,
        },
      ])
      .select();

    console.log("INSERT DATA:", data);
    console.log("INSERT ERROR:", error);

    if (error) {
      alert("Erreur insertion");
      return;
    }

    alert("Client ajouté");

    setForm({
      name: "",
      phone: "",
      email: "",
      address: "",
    });

    fetchClients();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Clients</h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 400,
          marginTop: 20,
        }}
      >
        <input
          placeholder="Nom"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Téléphone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Adresse"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <button
          onClick={() => {
            console.log("CLICK OK");
            addClient();
          }}
          style={{
            background: "green",
            color: "white",
            padding: 10,
            border: "none",
          }}
        >
          Ajouter client
        </button>
      </div>

      <div style={{ marginTop: 40 }}>
        {clients.map((client) => (
          <div
            key={client.id}
            style={{
              border: "1px solid #333",
              padding: 15,
              marginBottom: 10,
            }}
          >
            <h3>{client.name}</h3>

            <p>{client.phone}</p>
            <p>{client.email}</p>
            <p>{client.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
