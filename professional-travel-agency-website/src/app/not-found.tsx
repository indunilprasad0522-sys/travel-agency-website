import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 text-center">
      <div className="max-w-md">
        <h1 className="text-9xl font-black text-emerald-500 mb-4">404</h1>
        <h2 className="text-3xl font-black text-slate-900 mb-6">Page Not Found</h2>
        <p className="text-slate-500 font-medium mb-10 leading-relaxed">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/30"
        >
          <Home className="w-5 h-5" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
