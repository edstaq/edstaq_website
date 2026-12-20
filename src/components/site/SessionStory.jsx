"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaBell } from "react-icons/fa6";

const steps = [
	{ tag: "Start of class", title: "Recall", text: "The student answers questions on earlier topics from memory." },
	{ tag: "During class", title: "Learn", text: "One teacher, one student, at the child's own pace." },
	{ tag: "End of class", title: "Recap", text: "The teacher goes over the main points once more." },
	{ tag: "Day 1, 4 and 7", title: "Revise", text: "Reminders in the EDSTAQ app bring the topic back." },
];

const alt = [
	["a student thinking back to the last class", "a teacher asking the student a question"],
	["a student curious about what she is learning", "a teacher explaining a circle"],
	["a confident student giving a thumbs up", "a teacher going over three points"],
	["a student looking at a reminder on her phone", "a teacher encouraging the student"],
];
const names = ["recall", "learn", "recap", "revise"];

function Talk({ step }) {
	if (step === 0)
		return (
			<>
				<p className="bubble me">Before we start: what did we learn last time?</p>
				<p className="bubble">Let me think… the area of a circle!</p>
				<p className="bubble me">Yes! And the formula?</p>
				<p className="bubble">π r²</p>
			</>
		);
	if (step === 1)
		return (
			<>
				<div className="board rounded-2xl bg-ink p-3 text-white">
					<p className="text-[11px] text-gold font-extrabold">● LIVE · 1 teacher, 1 student</p>
					<svg viewBox="0 0 200 110" className="mx-auto mt-1 h-16 md:h-28" aria-hidden>
						<circle className="draw" pathLength="1" cx="100" cy="55" r="45" fill="none" stroke="#fff" strokeWidth="3" />
						<path className="draw" pathLength="1" d="M100 55 H145" stroke="#ffc83d" strokeWidth="4" />
						<text x="118" y="49" fill="#ffc83d" fontSize="14">r</text>
					</svg>
				</div>
				<p className="bubble">Why is it r squared?</p>
				<p className="bubble me">Good question. Look at this.</p>
			</>
		);
	if (step === 2)
		return (
			<>
				<p className="bubble me">Today in three points:</p>
				{["What the area means", "The formula π r²", "One worked example"].map((x, i) => (
					<p key={x} className="tick" style={{ animationDelay: `${0.35 + i * 0.3}s` }}><b>✓</b> {x}</p>
				))}
				<p className="bubble">Got it!</p>
			</>
		);
	return (
		<div className="handset flex flex-col gap-2 rounded-[28px] border-[6px] border-ink bg-mist p-3 shadow-[0_20px_40px_rgba(5,15,113,.25)]">
			<div className="mx-auto h-1.5 w-12 rounded-full bg-ink/20" />
			<p className="font-extrabold">Revision reminders</p>
			{["Day 1", "Day 4", "Day 7"].map((d, i) => (
				<p key={d} className="tick justify-between" style={{ animationDelay: `${0.2 + i * 0.3}s` }}>
					<span><FaBell className="mr-1.5 inline text-gold" aria-hidden /> {d}</span><span className="text-royal font-extrabold">Area of a circle</span>
				</p>
			))}
		</div>
	);
}

const src = (who, i) => `/characters/${who}-${names[i]}.webp`;

// The pictures stay on the page, so changing step only swaps which one shows. `ready` steps have arrived.
function Figure({ who, side, step, ready, sizes }) {
	return names.map((name, i) => (i <= ready || i === step) && (
		<Image key={name} src={src(who, i)} alt={i === step ? `Illustration: ${alt[i][side]}` : ""} fill unoptimized sizes={sizes} loading="eager" fetchPriority={i === 0 ? "high" : "low"} decoding="sync" className={`object-contain object-bottom mix-blend-multiply origin-bottom transition-[opacity,translate,scale] ease-out motion-reduce:transition-none ${i === step ? "opacity-100 translate-x-0 scale-100 delay-150 duration-500" : `opacity-0 scale-95 duration-200 ${side ? "translate-x-8" : "-translate-x-8"}`}`} />
	));
}

function Scene({ step, hold, ready }) {
	return (
		<div className={`screen overflow-x-clip grid h-full w-full grid-cols-[46fr_54fr] grid-rows-[minmax(0,1fr)_auto] gap-y-3 rounded-[32px] border border-[#dfe4f5] bg-mist p-3 shadow-[0_24px_50px_rgba(5,15,113,.12)] md:grid-cols-[1fr_minmax(250px,320px)_1fr] md:grid-rows-1 md:items-center md:gap-x-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${hold ? "hold" : ""}`}>
			<div className="relative h-[84%] min-h-0 self-end md:order-1">
				<Figure who="student" side={0} step={step} ready={ready} sizes="(min-width: 768px) 30vw, 46vw" />
			</div>
			<div className="relative h-full min-h-0 md:order-3">
				<Figure who="teacher" side={1} step={step} ready={ready} sizes="(min-width: 768px) 30vw, 54vw" />
			</div>
			{/* keyed, so the chat plays again at every step while the pictures stay loaded */}
			<div key={step} className="col-span-2 flex flex-col gap-2 rounded-3xl bg-white p-3 text-sm md:order-2 md:col-span-1 md:bg-transparent md:p-0 md:text-base">
				<Talk step={step} />
			</div>
		</div>
	);
}

export default function SessionStory() {
	const ref = useRef(null);
	const [active, setActive] = useState(0);
	const [hold, setHold] = useState(false);
	const [done, setDone] = useState(0); // how far through the section, 0 to 1
	const [ready, setReady] = useState(0);
	// Fetch the pictures as the page opens, one step at a time: Recall first, then Learn, Recap, Revise.
	useEffect(() => {
		let gone = false;
		(async () => {
			for (let i = 0; i < names.length && !gone; i++) {
				await Promise.all(["student", "teacher"].map((who) => {
					const picture = new window.Image();
					picture.src = src(who, i);
					return picture.decode().catch(() => {});
				}));
				if (!gone) setReady(i + 1);
			}
		})();
		return () => {
			gone = true;
		};
	}, []);
	useEffect(() => {
		const scroll = () => {
			const box = ref.current.getBoundingClientRect();
			setHold(box.top > 8 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
			const done = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
			setDone(done);
			setActive(Math.min(Math.floor(done * steps.length), steps.length - 1));
		};
		scroll();
		window.addEventListener("scroll", scroll, { passive: true });
		window.addEventListener("resize", scroll);
		return () => {
			window.removeEventListener("scroll", scroll);
			window.removeEventListener("resize", scroll);
		};
	}, []);

	return (
		<div ref={ref} className="story h-[320vh]">
			<div className="sticky top-0 flex h-svh items-center pt-16">
				{/* Shows that scrolling moves the class along, and how much is left */}
				<div aria-hidden className="absolute -right-3 top-1/2 flex h-[55svh] -translate-y-1/2 flex-col items-center gap-2 xl:-right-6">
					<div className="relative w-1.5 flex-1 overflow-hidden rounded-full bg-royal/15">
						<span className="progress absolute inset-x-0 top-0 rounded-full bg-royal" style={{ height: `${done * 100}%` }} />
					</div>
					<span className={`text-sm font-extrabold text-royal ${done < 1 ? "animate-bounce" : "opacity-0"}`}>↓</span>
				</div>
				<div className="pin flex w-full flex-col gap-4">
					<div className="how-head text-center">
						<p className="kicker">How it works</p>
						<h2 className="mt-1 text-2xl font-extrabold md:text-4xl">One class, from recall to revision</h2>
					</div>
					<div className="stage max-lg:order-2 flex h-[min(500px,calc(100svh-384px))] md:h-[min(430px,calc(100svh-370px))] items-center justify-center">
						<Scene step={active} hold={hold} ready={ready} />
					</div>
					<p className="max-lg:order-3 text-center text-xs text-[#66709a]">Sample class, for illustration</p>
					<ol className="max-lg:order-1 lg:grid lg:grid-cols-4 lg:gap-4">
						{steps.map((x, i) => (
							<li key={x.title} className={active === i ? "" : "hidden lg:block"}>
								<article className={`card h-full w-full !p-4 transition duration-500 ${active === i ? "scale-100" : "scale-95 opacity-45"}`}>
									<p className="text-xs font-extrabold text-royal">{x.tag}</p>
									<h3 className="text-xl font-extrabold">{x.title}</h3>
									<p className="mt-1 text-sm leading-6">{x.text}</p>
								</article>
							</li>
						))}
					</ol>
				</div>
			</div>
		</div>
	);
}
