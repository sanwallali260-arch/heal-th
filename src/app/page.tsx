// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-green-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-green-900 mb-4">
        Stay Fit, Stay Healthy
      </h1>

      {/* Subtext */}
      <p className="text-lg text-green-700 mb-6 text-center max-w-xl">
        Your health is your wealth. Eat clean, train hard,  
        and live a balanced lifestyle every day.
      </p>

      {/* Picture */}
      <img
        src="/fitness.jpg"
        alt="Fitness"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
