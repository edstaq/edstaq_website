"use client";
import { useEffect, useRef, useState } from "react";
import { FaBell } from "react-icons/fa6";

// The same lesson, side by side. Scrolling is the clock: class day, day 1, day 4, day 7, later.
const moments = [
	{ tab: "Class", say: "Both students learn the same formula today.", blur: 0, without: 100 },
	{ tab: "Day 1", say: "A reminder arrives. One quick look brings it back.", blur: 1.5, without: 60, bell: true },
	{ tab: "Day 4", say: "Second reminder. The topic is fresh again.", blur: 3.5, without: 38, bell: true },
	{ tab: "Day 7", say: "Third reminder. It is now easier to recall.", blur: 5, without: 24, bell: true },
	{ tab: "Later", say: "Without revision it is hard to recall. With revision, much easier.", blur: 7, without: 14 },
];
const last = moments.length - 1;

// With reminders: every new day refills the memory to full, then it falls back.
// Each number is the lowest point of that stage; it rises every time, towards full.
const lowest = [60, 74, 85, 93, 98];
const hold = 0.15; // share of each stage that stays full, so the refill is easy to see

function Lesson({ title, blur, level, good, bell, refilled }) {
	return (
		<div className={`rounded-2xl border-2 p-3 sm:p-4 text-center ${good ? "border-royal bg-tint" : "border-[#e3e6f2] bg-[#f4f5f9]"}`}>
			<p className={`text-xs sm:text-sm font-extrabold ${good ? "text-royal" : "text-[#66709a]"}`}>{title}</p>
			<div className="relative mt-3 rounded-xl bg-white py-4 sm:py-5 shadow-sm">
				{bell && <span key={bell} className="ring-bell absolute -right-2 -top-3 text-2xl text-gold drop-shadow" aria-hidden><FaBell /></span>}
				<p className="text-2xl sm:text-3xl font-extrabold" style={blur > 0.2 ? { color: "transparent", textShadow: `0 0 ${blur * 2}px rgb(5 15 113 / ${1 - blur / 11})` } : undefined}>A = πr²</p>
			</div>
			<p className="mt-2 text-[11px] text-[#66709a]">Memory</p>
			<div className={`mt-1 h-3 overflow-hidden rounded-full bg-white ${refilled ? "breathe" : ""}`}>
				<div className={`h-full rounded-full ${good ? "bg-royal" : "bg-[#a7aec8]"} ${refilled ? "transition-[width] duration-300" : ""}`} style={{ width: `${level}%` }} />
			</div>
		</div>
	);
}

export default function Method147() {
	const ref = useRef(null);
	const [f, setF] = useState(0); // 0 to 5, follows the scroll position

	useEffect(() => {
		const scroll = () => {
			const box = ref.current.getBoundingClientRect();
			const room = box.height - window.innerHeight;
			setF(Math.min(Math.max(-box.top / room, 0), 1) * moments.length);
		};
		scroll();
		window.addEventListener("scroll", scroll, { passive: true });
		window.addEventListener("resize", scroll);
		return () => {
			window.removeEventListener("scroll", scroll);
			window.removeEventListener("resize", scroll);
		};
	}, []);

	const step = Math.min(Math.floor(f), last);
	const next = moments[Math.min(step + 1, last)];
	const part = f - step;
	const mix = (a, b) => a + (b - a) * part;
	const m = moments[step];
	const fall = step === 0 ? part : Math.min(Math.max((part - hold) / (1 - hold), 0), 1);
	const withIt = 100 - (100 - lowest[step]) * fall;
	const refilled = step > 0 && part < hold;

	const jump = (i) => {
		const el = ref.current;
		const room = el.offsetHeight - window.innerHeight;
		window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (room * (i + 0.15)) / moments.length, behavior: "smooth" });
	};

	return (
		<section ref={ref} id="method" className="h-[380vh]">
			<div className="sticky top-0 flex h-svh items-center pt-14">
				<div className="pin wrap grid items-center gap-5 lg:grid-cols-2 lg:gap-10">
					<div className="text-center lg:text-left">
						<p className="kicker">Neurostaq · the 147 method</p>
						<h2 className="h2 mt-2 lg:mt-3">After class, the topic comes back</h2>
						<p className="mt-3 hidden text-lg leading-8 sm:block lg:mt-5">We forget what we learn quickly unless we go back to it. EDSTAQ reminds the student to revisit each topic 1, 4 and 7 days after the session.</p>
						<p className="mt-2 text-sm font-extrabold text-royal lg:mt-4">Keep scrolling to move through the days ↓</p>
						<p className="mt-2 hidden leading-7 lg:block">Built on spaced repetition and the forgetting curve. Reminders arrive in the EDSTAQ app.</p>
					</div>
					<div className="card !p-4 sm:!p-6">
						<div className="grid grid-cols-5 gap-1" role="group" aria-label="Choose a day">
							{moments.map((x, i) => (
								<button type="button" key={x.tab} aria-pressed={i === step} onClick={() => jump(i)} className="cursor-pointer text-xs sm:text-sm font-extrabold">
									<span className="mb-2 block h-1.5 overflow-hidden rounded-full bg-tint">
										<span className="block h-full bg-gold" style={{ width: `${Math.min(Math.max(f - i, 0), 1) * 100}%` }} />
									</span>
									<span className={i === step ? "text-royal" : "text-[#66709a]"}>{x.tab}</span>
								</button>
							))}
						</div>
						<div className="mt-4 grid grid-cols-2 gap-3">
							<Lesson title="Without revision" blur={mix(m.blur, next.blur)} level={mix(m.without, next.without)} />
							<Lesson title="With 147 reminders" blur={((100 - withIt) * 1.5) / 40} level={withIt} good bell={m.bell ? m.tab : null} refilled={refilled} />
						</div>
						<p className="mt-3 min-h-12 text-center text-sm sm:text-base font-extrabold">{m.say}</p>
						<p className="mt-1 text-center text-[11px] text-[#66709a]">Illustration of the idea, not measured data.</p>
					</div>
				</div>
			</div>
		</section>
	);
}
