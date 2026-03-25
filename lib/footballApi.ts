export async function getFootballGames(date: string) {
  const res = await fetch(
    `https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=${date}&s=Soccer`
  );
  const data = await res.json();
  return data.events || [];
}
