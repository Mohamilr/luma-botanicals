import { routine } from "@/data/landing";

export function RoutineSection() {
  return (
    <section id="routine" className="section-shell py-24">
      <div className="routine-panel rounded-[2.5rem] p-6 text-primary-foreground md:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h2 className="mt-5 max-w-2xl text-heading-1 font-semibold leading-tight">
              A ritual small enough to keep.
            </h2>
          </div>
          <div className="grid gap-4">
            {routine.map((step, index) => (
              <div
                key={step}
                className="rounded-[1.5rem] border border-white/14 bg-white/10 p-5 backdrop-blur"
              >
                <p className="text-on-primary-soft text-sm font-bold">
                  0{index + 1}
                </p>
                <p className="mt-2 text-lg font-semibold leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
