import { supabase } from "@/lib/supabase";

async function getAnalysis(id: string) {
  const res = await fetch(`/api/analyze/${id}`);
  return res.json();
}

export default async function MatchPage({ params }: any) {
  const { data: game } = await supabase
    .from("games")
    .select("*")
    .eq("id", params.id)
    .single();

  const { analysis } = await getAnalysis(params.id);

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {game.home_team} vs {game.away_team}
      </h2>
      <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
        {analysis
          ? JSON.stringify(analysis, null, 2)
          : "Análise indisponível."}
      </pre>
    </main>
  );
}
