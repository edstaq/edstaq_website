import Link from "next/link";
import { FaBell } from "react-icons/fa6";
import ClassPicker from "@/components/site/ClassPicker";
import DemoForm from "@/components/site/DemoForm";
import JsonLd from "@/components/site/JsonLd";
import Method147 from "@/components/site/Method147";
import Journey from "@/components/site/Journey";
import EngagementChart from "@/components/site/EngagementChart";
import Reveal from "@/components/site/Reveal";
import RevisionTimeline from "@/components/site/RevisionTimeline";
import HeroBackground from "@/components/site/HeroBackground";
import SessionStory from "@/components/site/SessionStory";
import Testimonials from "@/components/site/Testimonials";
import { faqs, MINI_ASSESSMENT, testimonials, WHATSAPP } from "@/lib/content";

export const metadata = {
	title: { absolute: "1:1 Online Tuition in Kerala, Classes 1–12 | EDSTAQ" },
	description: "Live one-to-one online tuition for classes 1 to 12, State, CBSE and ICSE. Revision reminders on day 1, 4 and 7, and reports for parents. Book a free demo class.",
	alternates: { canonical: "/" },
};

const subjects = ["Maths", "Science", "English", "Malayalam", "Hindi", "Social", "Arabic", "IT", "Accountancy", "Business Studies", "Psychology", "Sociology"];
const support = [
	["Free mentor", "Academic guidance, emotional support, strengths, interests and career guidance."],
	["Crisp notes", "A short written note after each class, in the EDSTAQ app."],
	["Voice notes", "The teacher's audio explanation of the day's topic, in the app."],
	["Flexible time", "Sessions are fixed around school and family time."],
];

// Test clips are for trying the players; they are never shown on the live site.
const shown = testimonials.filter((x) => !x.test || process.env.VERCEL_ENV !== "production");

export default function Home() {
	return (
		<>
			<JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />

			<JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Live 1:1 online tuition", serviceType: "Online tutoring", description: "Live one-to-one online classes for classes 1 to 12 (State, CBSE, ICSE) in Malayalam or English, with revision reminders on day 1, 4 and 7.", provider: { "@type": "EducationalOrganization", name: "EDSTAQ", url: "https://www.edstaq.com/" }, areaServed: ["Malappuram", "Palakkad", "Thrissur", "Kozhikode", "Kerala"], audience: { "@type": "EducationalAudience", educationalRole: "student" } }} />

			<section className="relative overflow-hidden bg-linear-160 from-royal via-navy to-ink text-white">
				<HeroBackground />
				<div className="wrap relative z-10 pt-12 pb-28 text-center">
					<div aria-hidden className="hidden xl:block">
						<div className="glass float left-0 top-24"><b>Recall ✓</b><span>“Area of a circle?” π r²</span></div>
						<div className="glass float right-0 top-16" style={{ animationDelay: "-2s" }}><b><FaBell className="mr-1 inline text-gold" aria-hidden />Day 4</b><span>Time to revise Chapter 2</span></div>
						<div className="glass float left-10 top-[24rem]" style={{ animationDelay: "-4s" }}><b>📝 Crisp note</b><span>Ready in the app</span></div>
						<div className="glass float right-8 top-[22rem]" style={{ animationDelay: "-3s" }}><b>Teacher review</b><span>Shared after class</span></div>
					</div>
					<ul className="flex flex-wrap justify-center gap-2">
						{["Classes 1–12", "State", "CBSE", "ICSE"].map((c, i) => <li key={c} className="pop rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-extrabold backdrop-blur" style={{ animationDelay: `${i * 0.1}s` }}>{c}</li>)}
					</ul>
					<h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight">
						<span className="rise block">Learnt today.</span>
						<span className="rise block" style={{ animationDelay: ".15s" }}><span className="shine">Remembered at the exam?</span></span>
					</h1>
					<p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-tint">1:1 online tuition with revision reminders on day 1, 4 and 7 after every class.</p>
					<div className="mt-8 flex flex-wrap justify-center gap-3">
						<a href="#book" className="btn btn-gold">Book a free demo class →</a>
						<a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-glass">WhatsApp us</a>
					</div>
					<RevisionTimeline />
				</div>
				<svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute bottom-0 h-16 w-full text-mist"><path fill="currentColor" d="M0 50 C 240 100 480 0 720 40 S 1200 90 1440 30 V90 H0Z" /></svg>
			</section>

			<section aria-label="Subjects" className="marquee py-6">
				<div>
					{[0, 1].map((copy) => (
						<ul key={copy} aria-hidden={copy === 1} className="flex gap-3">
							{subjects.map((s) => <li key={s} className="whitespace-nowrap rounded-full bg-white px-6 py-3 font-extrabold shadow-md">{s}</li>)}
						</ul>
					))}
				</div>
				<p className="mt-4 text-center text-xs text-[#66709a]">Subjects depend on class, syllabus and teacher availability.</p>
			</section>

			<section className="wrap pb-20"><Reveal><ClassPicker /></Reveal></section>

			<Journey />

			<section id="how" className="scroll-mt-[-90px] bg-white pb-20">
				<div className="wrap">
					<SessionStory />
				</div>
			</section>

			<Method147 />

			<section id="parents" className="stars bg-linear-150 from-royal via-navy to-ink py-20 text-white">
				<div className="wrap grid items-center gap-10 lg:grid-cols-2">
					<Reveal>
						<p className="kicker !text-gold">For parents</p>
						<h2 className="h2 mt-3">Know how the learning is going</h2>
						<ul className="mt-6 space-y-4 text-lg leading-8">
							<li><b>Teacher review</b> for each session.</li>
							<li><b>Listening reports</b>, daily, weekly and monthly. They show attention in class, not how much was understood.</li>
							<li><b>Progress reports</b> from test papers, unit tests and exams.</li>
						</ul>
					</Reveal>
					<Reveal delay={150}>
						<div className="card text-ink">
							<p className="text-xs font-extrabold text-[#66709a]">SAMPLE SCREEN</p>
							<EngagementChart />
							<div className="mt-5 rounded-2xl bg-tint p-4">
								<b>Teacher review</b>
								<p className="text-sm">What went well and what to practise next.</p>
							</div>
						</div>
					</Reveal>
				</div>
			</section>

			{(shown.length > 0 || process.env.VERCEL_ENV !== "production") && <Testimonials items={shown} />}

			<section className="stars bg-linear-150 from-royal via-navy to-ink py-20 text-white">
				<div className="wrap">
					<p className="kicker !text-gold">The right teacher</p>
					<h2 className="h2 mt-3 max-w-2xl">Try free demo classes, then choose</h2>
					<p className="mt-5 max-w-2xl text-lg leading-8">Pick the teacher whose style suits your child. If the match is not right later, you can change teacher.</p>
					<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{support.map(([t, d], i) => (
							<Reveal key={t} delay={i * 100}>
								<article className="card h-full text-ink">
									<h3 className="text-lg font-extrabold">{t}</h3>
									<p className="mt-2 text-sm leading-7">{d}</p>
								</article>
							</Reveal>
						))}
					</div>
					<div className="mt-10 rounded-3xl bg-tint p-8 text-ink flex flex-wrap items-center justify-between gap-5">
						<div>
							<h2 className="text-2xl font-extrabold">Not sure where your child is stuck?</h2>
							<p className="mt-2">Try the free Mini Assessment, or ask us for a free 1:1 assessment.</p>
						</div>
						<div className="relative">
							<span className="free-tag">FREE</span>
							<a href={MINI_ASSESSMENT} target="_blank" rel="noreferrer" className="btn">Start the Mini Assessment</a>
						</div>
					</div>
				</div>
			</section>

			<section className="bg-white py-20">
				<div className="wrap !max-w-3xl">
					<h2 className="h2 text-center">Questions parents ask</h2>
					<div className="mt-10 space-y-3">
						{faqs.map((f) => (
							<details key={f.q} className="group rounded-2xl bg-mist p-5">
								<summary className="flex cursor-pointer list-none justify-between gap-4 font-extrabold">{f.q}<span className="text-royal transition group-open:rotate-45">+</span></summary>
								<p className="mt-3 leading-7">{f.a}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			<section id="book" className="py-20">
				<div className="wrap grid items-start gap-10 lg:grid-cols-2">
					<div>
						<p className="kicker">Free demo class</p>
						<h2 className="h2 mt-3">See a class before you decide</h2>
						<p className="mt-5 text-lg leading-8">Live 1:1 online classes from Kerala, taught in Malayalam or English.</p>
						<Link href="/contact-us" className="mt-4 inline-block font-extrabold text-royal underline">Other questions? Contact us</Link>
					</div>
					<DemoForm />
				</div>
			</section>
		</>
	);
}
