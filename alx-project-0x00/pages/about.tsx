import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">About This Project</h1>
        <p className="text-base sm:text-lg text-gray-300 max-w-xl">
          This project is part of the ALX Frontend Engineering program.
          It is built using Next.js, TypeScript, and Tailwind CSS.
        </p>
      </main>
    </>
  );
}
