import { db } from "@/db";
import { catLitters } from "@/db/schema";
import { desc } from "drizzle-orm";
import { createCatLitter, deleteCatLitter } from "./actions";

export default async function DashboardPage() {
  const litters = await db
    .select()
    .from(catLitters)
    .orderBy(desc(catLitters.createdAt));

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-4 text-3xl font-bold">Cat Litter Tracker</h1>

      <form action={createCatLitter} className="mb-8 space-y-4 rounded border p-4">
        <h2 className="text-xl font-semibold">Añadir arena</h2>

        <input name="brand" placeholder="Marca" required className="w-full rounded border p-2" />

        <input name="name" placeholder="Nombre" required className="w-full rounded border p-2" />

        <select name="type" required className="w-full rounded border p-2">
          <option value="">Selecciona tipo de arena</option>
          <option value="Aglomerante">Aglomerante</option>
          <option value="Bentonita">Bentonita</option>
          <option value="Sílice">Sílice</option>
          <option value="Vegetal">Vegetal</option>
          <option value="Madera">Madera</option>
          <option value="Papel reciclado">Papel reciclado</option>
          <option value="Otra">Otra</option>
        </select>

        <input
          name="price"
          type="number"
          step="0.01"
          placeholder="Precio (€)"
          required
          className="w-full rounded border p-2"
        />

        <input
          name="liters"
          type="number"
          step="0.1"
          placeholder="Cantidad en litros"
          required
          className="w-full rounded border p-2"
        />

        <input
          name="rating"
          type="number"
          min="1"
          max="10"
          placeholder="Valoración 1-10"
          required
          className="w-full rounded border p-2"
        />

        <textarea
          name="notes"
          placeholder="Notas: olor, polvo, si aglomera bien..."
          className="w-full rounded border p-2"
        />

        <button className="rounded bg-black px-4 py-2 text-white">
          Guardar
        </button>
      </form>

      {litters.length === 0 ? (
        <p>No hay arenas registradas todavía.</p>
      ) : (
        <ul className="space-y-4">
          {litters.map((litter) => {
            const pricePerLiter = litter.price / litter.liters;

            return (
              <li key={litter.id} className="rounded border p-4">
                <h2 className="font-semibold">
                  {litter.brand} - {litter.name}
                </h2>

                <p>Tipo: {litter.type}</p>
                <p>Precio: {litter.price.toFixed(2)} €</p>
                <p>Cantidad: {litter.liters} L</p>
                <p>Precio por litro: {pricePerLiter.toFixed(2)} €/L</p>
                <p>Valoración: {litter.rating}/10</p>

                {litter.notes && <p>Notas: {litter.notes}</p>}

                <form action={deleteCatLitter} className="mt-4">
                  <input type="hidden" name="id" value={litter.id} />
                  <button
                    type="submit"
                    className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                  >
                    Borrar
                  </button>
                </form>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}