"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: "starter" | "main" | "dessert" | "drink";
  priceInPaise: number;
}

const emptyForm = {
  name: "",
  description: "",
  category: "main",
  priceInPaise: 0
} as const;

export function MenuManager() {
  const [form, setForm] = useState({ ...emptyForm });
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadItems() {
    setLoading(true);
    setError(null);

    const res = await fetch("/api/menu-items", { cache: "no-store" });
    const json = await res.json();

    if (!res.ok) {
      setError(json.error ?? "Failed to load menu");
      setLoading(false);
      return;
    }

    setItems(json.data);
    setLoading(false);
  }

  useEffect(() => {
    void loadItems();
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const res = await fetch("/api/menu-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        priceInPaise: Number(form.priceInPaise)
      })
    });

    if (!res.ok) {
      const json = await res.json();
      setError(json.error ?? "Failed to add menu item");
      return;
    }

    setForm({ ...emptyForm });
    await loadItems();
  }

  async function onDelete(id: string) {
    setError(null);

    const res = await fetch(`/api/menu-items/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) {
      const json = await res.json();
      setError(json.error ?? "Failed to delete menu item");
      return;
    }

    await loadItems();
  }

  const formattedItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        displayPrice: `₹${(item.priceInPaise / 100).toFixed(2)}`
      })),
    [items]
  );

  return (
    <section className="card">
      <h2>Menu Management</h2>
      <p>Add dishes and review what customers can order.</p>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <input
          required
          placeholder="Dish name"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(event) =>
            setForm((current) => ({ ...current, description: event.target.value }))
          }
        />
        <select
          value={form.category}
          onChange={(event) =>
            setForm((current) => ({ ...current, category: event.target.value as MenuItem["category"] }))
          }
        >
          <option value="starter">Starter</option>
          <option value="main">Main</option>
          <option value="dessert">Dessert</option>
          <option value="drink">Drink</option>
        </select>
        <input
          type="number"
          min="1"
          step="1"
          required
          placeholder="Price (paise)"
          value={form.priceInPaise}
          onChange={(event) =>
            setForm((current) => ({ ...current, priceInPaise: Number(event.target.value) }))
          }
        />
        <button type="submit">Add Menu Item</button>
      </form>

      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}

      {loading ? (
        <p>Loading menu items...</p>
      ) : (
        <ul style={{ display: "grid", gap: "0.5rem", padding: 0, listStyle: "none" }}>
          {formattedItems.map((item) => (
            <li key={item.id} className="card" style={{ padding: "0.75rem" }}>
              <strong>{item.name}</strong> ({item.category}) — {item.displayPrice}
              {item.description ? <div>{item.description}</div> : null}
              <button type="button" onClick={() => void onDelete(item.id)} style={{ marginTop: "0.5rem" }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
