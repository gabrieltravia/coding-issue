import { ScoreboardTable } from "@/components/ScoreboardTable";
export default function ScoreboardPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white px-8 py-10 dark:bg-[#0F0F10]">
      <div className="w-full space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Scoreboard
        </h1>

        <div className="w-full border-t border-gray-800"></div>
      </div>
      <ScoreboardTable />
    </main>
  );
}
