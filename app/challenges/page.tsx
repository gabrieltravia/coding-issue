import { ChallengesTable } from "@/components/ChallengesTable";

export default function Challenges() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white px-8 py-10 dark:bg-[#0F0F10]">
      <div className="w-full space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Challenges
        </h1>

        <div className="w-full border-t border-gray-800"></div>

        <p className="text-lg font-light text-gray-400 italic">
          &quot;A man who loves to walk will walk more than a man who loves his
          destination&quot;
        </p>
      </div>

      <ChallengesTable />
    </main>
  );
}
