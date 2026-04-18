import { Home, MessageSquare, Activity, User } from "lucide-react";

export function Navigation() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <nav className="glass rounded-[2rem] px-6 py-4 flex items-center gap-8">
        <button className="text-brand-lime hover:scale-110 transition-transform">
          <Home strokeWidth={1.5} size={24} />
        </button>
        <button className="text-gray-400 hover:text-gray-200 hover:scale-110 transition-all">
          <MessageSquare strokeWidth={1.5} size={24} />
        </button>
        <button className="text-gray-400 hover:text-gray-200 hover:scale-110 transition-all">
          <Activity strokeWidth={1.5} size={24} />
        </button>
        <button className="text-gray-400 hover:text-gray-200 hover:scale-110 transition-all">
          <User strokeWidth={1.5} size={24} />
        </button>
      </nav>
    </div>
  );
}
