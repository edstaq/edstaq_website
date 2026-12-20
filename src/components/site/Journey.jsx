"use client";
import { useEffect, useRef, useState } from "react";
import { MINI_ASSESSMENT } from "@/lib/content";

const steps = [
	{ icon: "📝", title: "Mini Assessment", free: true, text: "A short online check. Answer a few questions and get a report.", link: ["Start now", MINI_ASSESSMENT] },
	{ icon: "🔍", title: "Advanced Assessment", free: true, text: "One-to-one with our team, with the student and a parent. It finds the learning gaps." },
	{ icon: "👩‍🏫", title: "Demo class", free: true, text: "Try a live 1:1 class and see if the teacher suits your child.", link: ["Book a demo", "#book"] },
	{ icon: "🎓", title: "Regular classes", text: "Live 1:1 classes at the time fixed for you, with flexible timing." },
];

export default function Journey() {
	const ref = useRef(null);
	const [reach, setReach] = useState(0); // height of the filled line, in pixels

	useEffect(() => {
		const scroll = () => {
			const box = ref.current.getBoundingClientRect();
			setReach(Math.min(Math.max(window.innerHeight * 0.65 - box.top, 0), box.height));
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
		<section id="journey" className="py-20">
			<div className="wrap !max-w-3xl">
				<p className="kicker text-center">Your journey with us</p>
				<h2 className="h2 mt-3 text-center">From the first check to regular classes</h2>
				<ol ref={ref} className="relative mt-12 space-y-8">
					<span aria-hidden className="absolute bottom-0 left-7 top-0 w-1 rounded bg-tint" />
					<span aria-hidden className="absolute left-7 top-0 w-1 rounded bg-linear-to-b from-royal to-gold" style={{ height: reach }} />
					{steps.map((s, i) => (
						<Step key={s.title} s={s} n={i + 1} reach={reach} />
					))}
				</ol>
				<p className="mt-8 text-center text-sm">You can also book a demo class directly.</p>
			</div>
		</section>
	);
}

function Step({ s, n, reach }) {
	const ref = useRef(null);
	const [on, setOn] = useState(false);
	useEffect(() => {
		setOn(reach >= ref.current.offsetTop + 30);
	}, [reach]);
	return (
		<li ref={ref} className="relative flex gap-4 sm:gap-6">
			<span className={`relative z-10 flex size-15 shrink-0 items-center justify-center rounded-full border-4 text-2xl transition duration-500 ${on ? "scale-110 border-gold bg-royal shadow-[0_0_30px_rgba(35,71,217,.5)]" : "border-tint bg-white grayscale"}`} aria-hidden>{s.icon}</span>
			<article className={`card flex-1 transition duration-500 ${on ? "opacity-100" : "translate-x-4 opacity-50"}`}>
				<div className="flex flex-wrap items-center gap-2">
					<p className="text-xs font-extrabold text-royal">STEP {n}</p>
					{s.free && <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-extrabold">FREE</span>}
				</div>
				<h3 className="mt-1 text-xl sm:text-2xl font-extrabold">{s.title}</h3>
				<p className="mt-2 leading-7">{s.text}</p>
				{s.link && (
					<a href={s.link[1]} {...(s.link[1].startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="mt-3 inline-block font-extrabold text-royal underline">{s.link[0]} →</a>
				)}
			</article>
		</li>
	);
}
