import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data } = await supabase
    .from("games")
    .select("*")
    .eq("sport", "basketball");
  return Response.json(data);
}
