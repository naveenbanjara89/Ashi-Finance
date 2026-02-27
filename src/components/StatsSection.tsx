import CountUp from "react-countup";

const stats = [
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 275, suffix: "+", label: "Financial Partners" },
  { value: 4000, suffix: "+", label: "Cities & Towns" },
  { value: 1, prefix: "₹", suffix: " Cr+", label: "Loans Disbursed" },
];

const StatsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-section-alt">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-card rounded-xl border border-border shadow-sm"
            >
              <div className="text-3xl md:text-4xl font-extrabold text-primary mb-2">
                <CountUp
                  end={stat.value}
                  duration={2}
                  separator=","
                  prefix={stat.prefix || ""}
                  suffix={stat.suffix || ""}
                  enableScrollSpy
                  scrollSpyDelay={200}
                  scrollSpyOnce
                />
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
