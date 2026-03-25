import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data } = await supabase
    .from("games")
    .select("*")
    .eq("sport", "football");
  return Response.json(data);
}
