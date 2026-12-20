"use client";
import { useState } from "react";
import { CLASSES, SYLLABI } from "@/lib/content";

export default function ClassPicker() {
	const [cls, setCls] = useState("");
	const [syllabus, setSyllabus] = useState("");
	const go = () => {
		window.dispatchEvent(new CustomEvent("edstaq:pick", { detail: { cls, syllabus } }));
		document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
	};
	const chip = (on) => `rounded-full px-4 py-2 text-sm font-extrabold cursor-pointer transition ${on ? "bg-royal text-white scale-105" : "bg-tint text-navy"}`;
	return (
		<div className="card">
			<h2 className="text-xl font-extrabold">Which class is your child in?</h2>
			<div className="mt-4 flex flex-wrap gap-2">
				{CLASSES.map((c) => <button type="button" key={c} aria-pressed={cls === c} onClick={() => setCls(c)} className={chip(cls === c)}>{c}</button>)}
			</div>
			<div className="mt-5 flex flex-wrap items-center gap-2">
				{SYLLABI.map((s) => <button type="button" key={s} aria-pressed={syllabus === s} onClick={() => setSyllabus(s)} className={chip(syllabus === s)}>{s}</button>)}
				<button type="button" onClick={go} className="btn ml-auto">Continue</button>
			</div>
		</div>
	);
}
