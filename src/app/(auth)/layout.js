import Navbar from "../components/Navbar";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-black">

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <main className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md border border-black/10 bg-white p-6 shadow-sm">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
