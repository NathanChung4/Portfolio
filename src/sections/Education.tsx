import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import { Card } from "@/components/Card";

const coursework = [
  "Data Structures & Algorithms",
  "Computer Organization",
  "Discrete Math",
  "Linear Algebra",
];

const leadership = [
  "Co-manage a $10K budget and logistics for an 80-member organization",
  "Led recruitment that brought in 30 new members",
  "Run game-day operations and outreach to outside speakers",
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
    {children}
  </div>
);

export const EducationSection = () => {
  return (
    <section id="education" className="pb-16 lg:pb-20" aria-label="Education and leadership">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="pb-8 md:pb-10 lg:px-10 lg:pt-12">
            <Eyebrow>Education</Eyebrow>
            <h3 className="font-serif text-2xl md:text-3xl mt-2">Texas A&amp;M University</h3>
            <p className="mt-2 text-white/60">
              B.S. Computer Science · GPA 3.64 · Expected May 2028
            </p>
            <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
            <p className="mt-4 text-sm text-white/50 font-semibold">Relevant coursework</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {coursework.map((c) => (
                <li
                  key={c}
                  className="text-xs font-semibold text-white/70 border border-white/15 rounded-full px-2.5 py-1"
                >
                  {c}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="pb-8 md:pb-10 lg:px-10 lg:pt-12">
            <Eyebrow>Leadership</Eyebrow>
            <h3 className="font-serif text-2xl md:text-3xl mt-2">
              Asian American InterVarsity
            </h3>
            <p className="mt-2 text-white/60">
              Executive Leadership Team · Freshman small group leader · May 2025 – Present
            </p>
            <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
            <ul className="flex flex-col gap-3 mt-4">
              {leadership.map((item) => (
                <li key={item} className="flex gap-2 text-sm md:text-base text-white/60">
                  <CheckCircleIcon className="size-5 md:size-6 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
};
