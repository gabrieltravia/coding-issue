export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-24 dark:bg-[#0F0F10]">
      <div className="space-y-4 text-center">
        {/* Titolo Principale */}
        <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-6xl">
          Benvenuto in <span className="text-white">Coding Issue</span>
        </h1>

        {/* Sottotitolo */}
        <p className="mx-auto max-w-2xl text-lg text-gray-400 md:text-xl">
          La piattaforma perfetta per allenare le tua abilità da femboy!
        </p>

        {/* Citazione/Motto */}
        <p className="pt-2 font-mono text-sm text-gray-500 italic">
          &quot;There&apos;s no place like ~.&quot;
        </p>
      </div>
    </main>
  );
}
