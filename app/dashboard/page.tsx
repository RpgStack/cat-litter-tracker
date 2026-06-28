import { db } from "@/db";
import { catLitters } from "@/db/schema";

export default async function DashboardPage() {
  const litters = await db.select().from(catLitters);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-4 text-3xl font-bold">Cat Litter Tracker</h1>

      <p className="mb-8 text-gray-600">
        Aquí aparecerán las arenas de gato registradas.
      </p>

      {litters.length === 0 ? (
        <p>No hay arenas registradas todavía.</p>
      ) : (
        <ul className="space-y-4">
          {litters.map((litter) => (
            <li key={litter.id} className="rounded border p-4">
              <h2 className="font-semibold">
                {litter.brand} - {litter.name}
              </h2>
              <p>Tipo: {litter.type}</p>
              <p>Precio: {litter.price} €</p>
              <p>Valoración: {litter.rating}/5</p>
              {litter.notes && <p>Notas: {litter.notes}</p>}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}