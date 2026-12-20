"use client";
import { useEffect, useRef, useState } from "react";

// Audio and video testimonials in one sideways row. Add real ones to `testimonials` in lib/content.js,
// only after that parent has agreed to be on the website.
const samples = ["video", "audio", "audio", "video", "audio", "audio", "video"].map((type) => ({ type }));

// A video takes a column of its own; two audios share one column, so both are the same height.
function columns(list) {
	const cols = [];
	let open = null;
	for (const x of list) {
		if (x.type === "video") cols.push([x]);
		else if (open) {
			open.push(x);
			open = null;
		} else cols.push((open = [x]));
	}
	return cols;
}

// Starting one recording stops the others.
function onlyThisOne(event) {
	event.currentTarget
		.closest("section")
		.querySelectorAll("audio, video")
		.forEach((media) => media !== event.currentTarget && media.pause());
}

const round = "grid h-14 w-14 shrink-0 place-items-center rounded-full bg-royal text-xl text-white";

function Audio({ src, name }) {
	const audio = useRef(null);
	const [playing, setPlaying] = useState(false);
	const [done, setDone] = useState(0);
	const tap = () => (audio.current.paused ? audio.current.play() : audio.current.pause());
	return (
		<div className="flex items-center gap-3 rounded-2xl bg-mist p-3">
			<button type="button" onClick={src ? tap : undefined} className={round} aria-label={`${playing ? "Pause" : "Play"} ${name || "sample"}`}>
				{playing ? "❚❚" : "▶"}
			</button>
			<div className="flex h-10 flex-1 items-center gap-[3px]" aria-hidden>
				{Array.from({ length: 22 }, (_, i) => (
					<span key={i} className={`flex-1 rounded-full ${i / 22 < done ? "bg-royal" : "bg-royal/30"}`} style={{ height: `${25 + ((i * 37) % 70)}%` }} />
				))}
			</div>
			{src && (
				<audio
					ref={audio}
					src={src}
					preload="metadata"
					onPlay={(e) => {
						onlyThisOne(e);
						setPlaying(true);
					}}
					onPause={() => setPlaying(false)}
					onTimeUpdate={(e) => setDone(e.currentTarget.currentTime / e.currentTarget.duration || 0)}
				/>
			)}
		</div>
	);
}

function Card({ item, preview }) {
	const video = item.type === "video";
	return (
		<article className="card flex flex-1 flex-col justify-between gap-3 !p-4">
			{video && preview && (
				<div className="grid aspect-[9/16] w-full place-items-center rounded-2xl bg-linear-160 from-royal to-ink">
					<span className={round} aria-hidden>▶</span>
				</div>
			)}
			{video && !preview && (
				<video controls playsInline preload="metadata" poster={item.poster} src={item.src} onPlay={onlyThisOne} className="aspect-[9/16] w-full rounded-2xl bg-ink" />
			)}
			{!video && <Audio src={item.src} name={item.name} />}
			<div>
				<p className="font-extrabold">{preview ? `Sample: ${item.type} testimonial` : item.name}</p>
				<p className="text-sm">{preview ? "A parent's recording goes here." : item.about}</p>
			</div>
		</article>
	);
}

export default function Testimonials({ items }) {
	const preview = items.length === 0;
	const row = useRef(null);
	const [over, setOver] = useState(false); // arrows only when there is something to scroll to
	useEffect(() => {
		const check = () => setOver(row.current.scrollWidth > row.current.clientWidth + 1);
		check();
		window.addEventListener("resize", check);
		return () => window.removeEventListener("resize", check);
	}, [items]);
	const move = (way) => row.current.scrollBy({ left: way * row.current.clientWidth * 0.8, behavior: "smooth" });
	return (
		<section id="testimonials" className="py-20">
			<div className="wrap">
				<p className="text-center text-sm font-extrabold text-royal">From parents</p>
				<h2 className="text-center text-3xl font-extrabold md:text-4xl">Hear it in their own voice</h2>
				<div ref={row} data-lenis-prevent-horizontal="" className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
					{columns(preview ? samples : items).map((col, i) => (
						<div key={i} className="flex w-[250px] shrink-0 snap-start flex-col gap-4 first:ml-auto last:mr-auto sm:w-[280px]">
							{col.map((x, j) => (
								<Card key={x.src || j} item={x} preview={preview} />
							))}
						</div>
					))}
				</div>
				<div className={over ? "mt-3 flex justify-center gap-3" : "hidden"}>
					<button type="button" onClick={() => move(-1)} className="btn btn-line" aria-label="Previous testimonials">←</button>
					<button type="button" onClick={() => move(1)} className="btn btn-line" aria-label="More testimonials">→</button>
				</div>
			</div>
		</section>
	);
}
