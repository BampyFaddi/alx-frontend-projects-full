import Navbar from "../components/Navbar";

export default function Projects() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Projects</h1>
        <p className="text-base sm:text-lg text-gray-300 max-w-xl">
          Here are some of my featured frontend projects built with Next.js and TypeScript.
        </p>
      </main>
    </>
  );
}

