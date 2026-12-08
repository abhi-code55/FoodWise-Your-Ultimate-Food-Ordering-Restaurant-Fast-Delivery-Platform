import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-4 text-center">
      <div className="bg-[#007A55]/15 border border-[#007A55]/40 rounded-3xl p-10 max-w-md w-full">
        <p className="text-[#007A55] font-bold text-sm uppercase tracking-widest mb-3">
          404 — Page Not Found
        </p>
        <h1 className="text-3xl font-extrabold mb-4">FoodWise</h1>
        <p className="text-gray-400 mb-8">
          The page you are looking for could not be found. Return to the main FoodWise platform.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-[#007A55] hover:bg-[#006344] text-white font-semibold px-6 py-3 rounded-full transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
