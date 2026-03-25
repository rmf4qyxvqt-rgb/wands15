export async function getBasketballGames(date: string) {
  const res = await fetch(
    `https://www.balldontlie.io/api/v1/games?dates[]=${date}`
  );
  const data = await res.json();
  return data.data || [];
}
