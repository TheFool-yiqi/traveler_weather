import { Sparkles } from "lucide-react";

type StudentAdviceProps = {
  advice: string[];
};

export default function StudentAdvice({ advice }: StudentAdviceProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-amber-200" />
        <h2 className="text-lg font-semibold text-white">今日委托建议</h2>
      </div>
      <ul className="mt-3 space-y-2">
        {advice.map((item) => (
          <li
            key={item}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm leading-relaxed text-white/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
