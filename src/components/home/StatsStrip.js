const stats = [
  { value: '1996', label: 'Coaching in Dharwad since' },
  { value: '4', label: 'Entrance examinations covered' },
  { value: '2', label: 'Batch formats: 12-month and 2-month' },
  { value: 'Class 4 & 5', label: 'Grades the coaching prepares', small: true },
];

export default function StatsStrip() {
  return (
    <section className="border-y border-[#f0e6d2] bg-[#fbf7f0] py-12">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p
              className={`font-bold tracking-tight text-[#941932] ${
                stat.small ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl"
              }`}
            >
              {stat.value}
            </p>
            <p className="mx-auto mt-2 max-w-[14rem] text-sm leading-snug text-gray-700">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
