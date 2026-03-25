import { supabase } from "@/lib/supabase";

export default async function BasketballPage() {
  const { data: games } = await supabase
    .from("games")
    .select("*")
    .eq("sport", "basketball");

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-4">Basquete - Jogos do Dia</h2>
      <ul>
        {games?.map((game: any) => (
          <li key={game.id} className="mb-2">
            <a href={`/match/${game.id}`} className="text-blue-600 hover:underline">
              {game.time} | {game.home_team} vs {game.away_team}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
