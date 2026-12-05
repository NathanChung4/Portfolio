import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import zachImage from "@/assets/images/zach.jpg";
import etamImage from "@/assets/images/ETAM.png";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";

const TITLE =
  "How I ETAMed into the Texas A&M Computer Science Program WITHOUT the Auto Admit G.P.A.";
const DESCRIPTION = "How I got into CS without the 3.75 GPA requirement.";

export const metadata: Metadata = {
  title: "How I ETAMed into Texas A&M Computer Science",
  description: DESCRIPTION,
  alternates: { canonical: "/articles/etam-guide" },
  openGraph: { type: "article", title: TITLE, description: DESCRIPTION, publishedTime: "2025-07-01" },
};

export default function EtamGuidePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container pt-28 pb-20">
        <article className="max-w-2xl mx-auto">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white transition-colors"
          >
            <span aria-hidden="true">←</span> All articles
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/60">
              <time dateTime="2025-07-01">July 1, 2025</time>
              <span aria-hidden="true">·</span>
              <span>4 min read</span>
              <span aria-hidden="true">·</span>
              <span>School</span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl leading-tight mt-4">{TITLE}</h1>
            <p className="text-lg md:text-xl text-white/70 mt-5">{DESCRIPTION}</p>
          </header>

          <figure className="mt-10 -mx-4 md:-mx-16">
            <Image
              src={zachImage}
              alt="The Zachry Engineering Education Complex at Texas A&M"
              priority
              sizes="(min-width: 768px) 800px, 100vw"
              className="w-full h-72 md:h-96 rounded-xl object-cover"
            />
          </figure>

          <div className="article mt-12">
            <h2 className="!mt-0">How I Made It Into Texas A&amp;M Computer Science with a 3.6 GPA</h2>
            <p>
              Getting into Texas A&amp;M&apos;s Computer Science program through the ETAM process is
              no easy feat, especially when, like me, you don&apos;t reach the 3.75 GPA for automatic
              admission. If you&apos;re reading this as a student feeling discouraged or overwhelmed, I
              hope sharing my real journey will offer you hope, practical strategies, and a sense of
              community.
            </p>

            <h2>Understanding the Odds: CS Is Competitive</h2>
            <figure>
              <Image
                src={etamImage}
                alt="ETAM 2024 placement statistics for Computer Science"
                sizes="(min-width: 768px) 672px, 100vw"
                className="w-full"
              />
            </figure>
            <p>
              Let&apos;s start with some context. In 2024, 517 students selected Computer Science as
              their first-choice major for ETAM. Only 351 were placed through auto-admit (GPA ≥ 3.75).
              The other 92 holistic review spots (across all choices) were highly competitive, showing
              just how crucial your entire application becomes if you&apos;re not in the auto-admit
              group.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Application Path</th>
                  <th scope="col">Number Placed</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1st Choice (Auto-Admit ≥3.75)</td>
                  <td className="tabular-nums">351</td>
                </tr>
                <tr>
                  <td>1st/2nd/3rd Choice (Holistic)</td>
                  <td className="tabular-nums">92</td>
                </tr>
                <tr>
                  <td className="font-semibold text-white">Total CS Placements</td>
                  <td className="font-semibold text-white tabular-nums">443</td>
                </tr>
              </tbody>
            </table>

            <h2>My Story: The Real Highs and Lows</h2>
            <h3>Highs</h3>
            <p>
              <strong>Building a Community:</strong> Finding organizations like Aggie Coding Club and
              Aggie AI Society gave me a sense of belonging and tons of relevant experience, both for my
              essays and my personal growth.
            </p>
            <p>
              <strong>Internships Matter:</strong> Internships at Edikt Studios and Arkane Digital
              provided me with rich, specific stories and experiences that shaped my essays and
              interviews.
            </p>
            <p>
              <strong>Projects Make a Difference:</strong> If you don&apos;t land an internship,
              don&apos;t worry! Personal projects, hackathons, or anything you&apos;ve built counts.
              These show real-world application and self-motivation.
            </p>
            <p>
              <strong>Support from Others:</strong> Reaching out to friends who had ETAM&apos;d before
              was absolutely crucial. Their advice on essays, what they wished they&apos;d done
              differently, and tips for specific classes made a huge difference in my preparation and
              confidence.
            </p>

            <h3>Lows</h3>
            <p>
              <strong>Missing Auto-Admit:</strong> Seeing my 3.6 GPA meant I&apos;d have to compete
              holistically, which was daunting.
            </p>
            <p>
              <strong>Comparison &amp; Self-Doubt:</strong> Watching friends seem to cruise through
              while I stressed over every detail sometimes made me doubt my own path.
            </p>
            <p>
              <strong>Juggling Commitments:</strong> Trying to do everything, join every club, ace every
              exam, keep up with friends, led me to the brink of burnout. I had to learn what to
              prioritize, and that it&apos;s okay to ask for help.
            </p>

            <h2>What Mattered Most in My Application</h2>
            <h3>1. Essays: Your Personal Pitch</h3>
            <p>
              Internships provided great content, but if you don&apos;t have one, highlight independent
              projects, hackathon work, or even class assignments that challenged you. Be specific about
              what you learned and how it fuels your goals. Don&apos;t just say you love coding. Show how
              you&apos;ve demonstrated that passion, learned from challenges, and grown over time.{" "}
              <a href="/etamessays.pdf" target="_blank" rel="noopener noreferrer">
                Check out my actual ETAM essays here
              </a>{" "}
              to see these strategies in action.
            </p>
            <p>
              <strong>Use the essay to:</strong>
            </p>
            <ul>
              <li>Show genuine passion for computer science and learning.</li>
              <li>
                Make your future ambitions clear. Mentioning things like grad school or research
                involvement at TAMU shows you&apos;ve thought ahead.
              </li>
              <li>
                Authentically praise TAMU: reference programs, faculty, or organizations that attract
                you and how you&apos;d contribute.
              </li>
              <li>
                Use the additional information essay to share context about your journey, any obstacles
                overcome, or lessons learned outside the classroom. These insights can be just as
                impactful as your grades.
              </li>
            </ul>

            <h3>2. Strategic Involvement</h3>
            <p>
              Select 2-3 organizations that excite you and go deep. Seek leadership, pitch project
              ideas, or help plan events. Depth beats breadth. Hackathons and coding competitions help
              you gain skills and create mini-projects for your portfolio (and essays!).
            </p>

            <h3>3. Network and Seek Advice</h3>
            <p>
              Don&apos;t underestimate the power of friends who&apos;ve been through ETAM. Ask about:
            </p>
            <ul>
              <li>What worked in their essays and what didn&apos;t.</li>
              <li>Study tips for tougher weed-out classes.</li>
              <li>Advice on managing time and sanity during stressful times.</li>
            </ul>
            <p>
              Their insights helped me catch common pitfalls, strengthen my essays, and make smarter
              class choices.
            </p>

            <h3>4. Academic Performance</h3>
            <p>
              Aim for as high a GPA as you can, but know you&apos;re more than a number. Constantly seek
              help, whether from friends, tutors, or professors if you&apos;re struggling.
            </p>

            <h3>5. Balance and Self-Care</h3>
            <p>
              Don&apos;t try to do it all at once. Balancing academics with a social life and self-care
              leads to better performance and less burnout. It&apos;s easy to forget this, but it truly
              matters.
            </p>

            <h2>If You Don&apos;t Get In: It&apos;s Not the End</h2>
            <p>
              If you don&apos;t make it into Computer Science, it doesn&apos;t close the door on a tech
              career or a fulfilling college experience. Texas A&amp;M has excellent departments in Data
              Engineering, Computer Engineering, Electrical Engineering, and more, where you can develop
              strong technical skills.
            </p>
            <p>Other options:</p>
            <ul>
              <li>Transfer at a later date.</li>
              <li>Add a CS minor.</li>
              <li>Discover a new passion in adjacent fields.</li>
            </ul>
            <p>
              Life often works out in unexpected and rewarding ways, and your choice of major won&apos;t
              define your entire future.
            </p>

            <h2>Honest Advice for Aspiring ETAM Students</h2>
            <ul>
              <li>
                <strong>Start connecting early:</strong> Join clubs, make friends, introduce yourself to
                peers ahead in the process, and don&apos;t be shy about asking for help or mentorship.
              </li>
              <li>
                <strong>Be real in your essays:</strong> Share your true story, your challenges, and your
                ambitions. Honest vulnerability is powerful.
              </li>
              <li>
                <strong>Focus on quality:</strong> Deep involvement and meaningful contributions trump a
                laundry list of shallow activities.
              </li>
              <li>
                <strong>Prioritize well-being:</strong> Take care of yourself so you have the energy to
                persist and grow.
              </li>
              <li>
                <strong>Keep perspective:</strong> There are many ways to a great tech career and a
                fulfilling college experience.
              </li>
            </ul>
            <p>
              If you&apos;re trying for ETAM, keep going. Reach out, ask for advice, do the work, and
              trust in your journey. You&apos;ve absolutely got this.
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white transition-colors"
            >
              <span aria-hidden="true">←</span> All articles
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
