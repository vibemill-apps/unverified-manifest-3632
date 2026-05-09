import { Counter, MapPanel, Timeline, NewsList } from "@/lib/components";
import { title, tagline, counters, regions, timelineEvents, newsItems } from "@/lib/data";

export default function Home() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="text-center space-y-2 py-7">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          {tagline}
        </p>
      </header>

      {/* Main grid with Counter cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {counters.map((counter, idx) => (
          <Counter
            key={idx}
            label={counter.label}
            value={counter.value}
            sublabel={counter.sublabel}
          />
        ))}
      </section>

      {/* MapPanel */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Regional Overview
        </h2>
        <MapPanel regions={regions} />
      </section>

      {/* Timeline */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Key Events
        </h2>
        <Timeline events={timelineEvents} />
      </section>

      {/* NewsList */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Latest Coverage
        </h2>
        <NewsList items={newsItems} />
      </section>
    </div>
  );
}
