
import { supabase } from "@/lib/supabase";

export async function GET(req: any, { params }: any) {
  const { data: game } = await supabase
    .from("games")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!game) {
    return Response.json({ error: "Jogo não encontrado." }, { status: 404 });
  }

  // Análise local simples baseada nos dados do jogo
  const analysis = {
    overview: `${game.home_team} vs ${game.away_team} (${game.league}) em ${game.date} às ${game.time}`,
    status: game.status,
    info: "Análise automática baseada em dados disponíveis. Sem IA paga.",
    // Adicione mais campos conforme desejar
  };

  return Response.json({ analysis });
}
