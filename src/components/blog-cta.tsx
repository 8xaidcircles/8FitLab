import Link from "next/link";

export function BlogCta({ goal }: { goal?: { goal_id: string; name: string } | null }) {
  const href = goal ? `/goal-fit?goal=${goal.goal_id}` : "/goal-fit";
  return (
    <aside className="relative overflow-hidden rounded-3xl border border-line bg-white p-6 text-center md:p-8">
      <div className="bg-brand-gradient absolute inset-x-0 top-0 h-1" />
      <p className="text-lg font-extrabold">あなたの現在地から最短の学習ロードマップを診断</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        現在のスキル・経歴から、Goal達成までのステップとおすすめサービスが分かります。
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link
          href={href}
          className="btn-reflection inline-flex items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe4ec_0%,#fff0d6_25%,#e8f8e0_50%,#dff3ff_75%,#ebe4ff_100%)] px-8 py-3.5 text-sm font-extrabold text-indigo shadow-lg shadow-white/25 transition hover:brightness-105 sm:px-10 sm:py-4 sm:text-base md:text-lg"
        >
          無料でGoal Fitを試す
        </Link>
      </div>
    </aside>
  );
}
