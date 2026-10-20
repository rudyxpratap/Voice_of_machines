import { Calendar, Users, Clock, Rocket } from "lucide-react";

export default function MissionStatsBanner() {
  const stats = [
    {
      icon: "calendar",
      label: "Launch Date",
      value: "July 16, 1969",
    },
    {
      icon: "users",
      label: "Crew Members",
      value: "3",
    },
    {
      icon: "clock",
      label: "Lunar Surface",
      value: "21h 36m",
    },
    {
      icon: "rocket",
      label: "Distance Traveled",
      value: "240,000 mi",
    },
  ];

  return (
    <section
      className="relative mx-auto flex w-full max-w-7xl justify-center px-6 pb-20 pt-8 sm:px-10 lg:px-16"
    >
      <div className="relative z-20 inline-block overflow-hidden rounded-2xl border border-white/10 bg-lunar/70 backdrop-blur-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-colors duration-150 hover:border-amber-400/30">
        <div className="grid grid-cols-2 gap-0 divide-x divide-y divide-white/5 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative flex flex-col items-center justify-center gap-3 p-8 sm:p-10 ${
                index % 2 === 0 ? "border-r border-white/5" : ""
              } ${index < stats.length - 2 ? "border-b border-white/5" : ""}`}
            >
              <span className="flex items-center justify-center rounded-full bg-white/5 p-3 text-gold">
                <StatIcon name={stat.icon} size={22} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gray-400">
                {stat.label}
              </span>
              <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatIcon({ name, size = 22 }) {
  switch (name) {
    case "calendar":
      return <Calendar size={size} />;
    case "users":
      return <Users size={size} />;
    case "clock":
      return <Clock size={size} />;
    case "rocket":
      return <Rocket size={size} />;
    default:
      return null;
  }
}
