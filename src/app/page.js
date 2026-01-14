export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-lg shadow-md w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">QuickPing</h1>
        <p className="text-gray-600 mb-6">
          Create a simple page. Get notified when someone clicks your ping.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
          Create Ping Page
        </button>
      </div>
    </main>
  );
}
