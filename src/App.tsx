import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-950 via-indigo-950 to-slate-950 text-white">
      <header className="border-b border-white/10 bg-slate-950/40 px-4 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-sky-200/70">
              Traveler Weather
            </p>
            <h1 className="text-lg font-semibold">旅行者校园天气助手</h1>
          </div>
          <a
            href={import.meta.env.VITE_PORTFOLIO_URL ?? "/"}
            className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80 transition hover:border-sky-300/40 hover:text-white"
          >
            返回作品集
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Home />
      </main>
    </div>
  );
}
