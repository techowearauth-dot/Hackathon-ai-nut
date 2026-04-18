import { Send } from "lucide-react";

export function AIInputField() {
  return (
    <div className="mt-8">
      <div className="glass rounded-2xl p-2 flex items-center gap-3">
        <input
          type="text"
          placeholder="Ask your gym buddy a question..."
          className="w-full bg-transparent border-none outline-none text-white px-4 placeholder:text-gray-600 font-light"
        />
        <button className="bg-brand-lime/10 p-3 rounded-xl text-brand-lime hover:bg-brand-lime/20 hover:scale-105 transition-all">
          <Send strokeWidth={1.5} size={20} />
        </button>
      </div>
    </div>
  );
}
