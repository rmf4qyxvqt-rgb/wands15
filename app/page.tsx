export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">FlowAI Sports</h1>
      <div className="mt-6 space-x-4">
        <a href="/football" className="text-blue-600 hover:underline">⚽ Futebol</a>
        <a href="/basketball" className="text-blue-600 hover:underline">🏀 Basquete</a>
      </div>
    </main>
  );
}
