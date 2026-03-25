import { supabase } from "@/lib/supabase";
import { getFootballGames } from "@/lib/footballApi";
import { getBasketballGames } from "@/lib/basketballApi";

export async function GET() {
  const today = new Date().toISOString().split("T")[0];

  await supabase.from("games").delete().neq("id", 0);

  const football = await getFootballGames(today);
  const basketball = await getBasketballGames(today);

  const games = [
    ...football.map((g: any) => ({
      sport: "football",
      league: g.strLeague,
      home_team: g.strHomeTeam,
      away_team: g.strAwayTeam,
      date: today,
      time: g.strTime,
      status: "scheduled",
    })),
    ...basketball.map((g: any) => ({
      sport: "basketball",
      league: g.league?.name,
      home_team: g.home_team.full_name,
      away_team: g.visitor_team.full_name,
      date: today,
      time: g.status,
      status: "scheduled",
    })),
  ];

  await supabase.from("games").insert(games);

  return Response.json({ success: true });
}
