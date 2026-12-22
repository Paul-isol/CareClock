import { LinkButton } from '../components/ui/Button';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Dignified Accessibility',
    body: 'Designed primarily for elderly patients and people managing chronic conditions. High contrast, generous touch targets and quiet typography reduce anxiety and eliminate guesswork.',
  },
  {
    number: '02',
    title: 'Zero Hard Deletes',
    body: 'Medications are archived with is_active = false rather than deleted. Every dose taken or missed remains permanently available for future physician consultations.',
  },
  {
    number: '03',
    title: 'Patient Timezone First',
    body: 'Schedules and reminders always compute against the patient’s stored local timezone, ensuring morning and evening prescriptions never drift due to server clocks.',
  },
  {
    number: '04',
    title: 'Honest Grace Period',
    body: 'Any pending dose left unanswered past its scheduled timestamp plus the 2-hour grace period transitions cleanly to Missed, keeping clinical adherence logs trustworthy.',
  },
];

export function Philosophy() {
  return (
    <div className="w-full bg-white pb-[90px]">
      <section className="w-full bg-cream px-6 md:px-[50px] py-20 border-b border-divider/70">
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-6 text-center">
          <span className="font-sans text-[10px] uppercase tracking-[2px] text-body">
            Our Philosophy
          </span>
          <h1 className="font-serif text-[46px] md:text-[62px] font-light leading-[1.03] text-ink">
            Calm technology built for{' '}
            <span className="italic">everyday care.</span>
          </h1>
          <p className="max-w-[660px] font-sans text-[16px] font-light leading-[25px] text-body">
            CareClock exists to replace cluttered pill trackers and paper
            scraps with a serene, clinically reliable record that supports both
            patients at home and physicians in consultation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 md:px-[50px] py-[75px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="flex flex-col gap-4 border border-divider bg-white p-8"
            >
              <span className="font-sans text-[10px] uppercase tracking-[2px] text-muted">
                {item.number}
              </span>
              <h2 className="font-serif text-[36px] font-light leading-none text-ink">
                {item.title}
              </h2>
              <p className="font-sans text-[16px] font-light leading-[25px] text-body">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <LinkButton to="/dashboard">Open Medication Dashboard</LinkButton>
          <LinkButton to="/history" variant="outline">
            View Adherence History
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
