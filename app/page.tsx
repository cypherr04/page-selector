import PageSelector from "../components/PageSelector";

export default function HomePage() {
  return (
    <main className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-black mb-4">Select Pages</h1>
      <PageSelector />
    </main>
  );
}
