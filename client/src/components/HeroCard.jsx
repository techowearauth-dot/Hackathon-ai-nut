export function HeroCard() {
  const goalKcal = 2000;
  const currentKcal = 1700;
  const remainingKcal = goalKcal - currentKcal;
  
  // Calculate percentage for circular progress
  const percentage = (currentKcal / goalKcal) * 100;
  const strokeDasharray = 283; // 2 * pi * r (r=45)
  const strokeDashoffset = strokeDasharray - (strokeDasharray * percentage) / 100;

  return (
    <div className="glass rounded-2xl p-6 flex items-center justify-between col-span-1 md:col-span-2 lg:col-span-3">
      <div className="space-y-2">
        <h2 className="text-4xl font-semibold tracking-tight text-white">Hello, Rajesh.</h2>
        <p className="text-lg text-gray-400 font-light">
          You're <span className="text-brand-lime font-medium">{remainingKcal} kcal</span> away from your goal.
        </p>
      </div>

      <div className="relative flex items-center justify-center">
        <svg className="w-24 h-24 transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="45"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-white/5"
          />
          <circle
            cx="48"
            cy="48"
            r="45"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-brand-lime transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-medium">{currentKcal}</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">kcal</span>
        </div>
      </div>
    </div>
  );
}
