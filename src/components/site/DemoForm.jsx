"use client";
import { useEffect, useState } from "react";
import { CLASSES, SYLLABI } from "@/lib/content";
import { submitEnquiry } from "@/lib/submit";

const empty = { name: "", cls: "", syllabus: "", place: "", phone: "" };

export default function DemoForm() {
	const [f, setF] = useState(empty);
	const [state, setState] = useState("idle");
	useEffect(() => {
		const pick = (e) => setF((old) => ({ ...old, ...e.detail }));
		window.addEventListener("edstaq:pick", pick);
		return () => window.removeEventListener("edstaq:pick", pick);
	}, []);
	const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

	async function send(e) {
		e.preventDefault();
		setState("sending");
		try {
			const { test } = await submitEnquiry(
				{ Name: f.name, Place: f.place, Email: "", Purpose: `Free demo class - ${f.cls}, ${f.syllabus}`, Phone: f.phone, WhatsApp: f.phone },
				"register_form"
			);
			setState(test ? "test" : "done");
			setF(empty);
		} catch {
			setState("error");
		}
	}

	return (
		<form onSubmit={send} className="card grid gap-4 sm:grid-cols-2 text-ink">
			<label className="text-sm font-extrabold">Parent or student name
				<input required autoComplete="name" className="field mt-1 font-normal" value={f.name} onChange={set("name")} />
			</label>
			<label className="text-sm font-extrabold">Place
				<input required className="field mt-1 font-normal" value={f.place} onChange={set("place")} />
			</label>
			<label className="text-sm font-extrabold">Class
				<select required className="field mt-1 font-normal" value={f.cls} onChange={set("cls")}>
					<option value="">Choose</option>
					{CLASSES.map((c) => <option key={c}>{c}</option>)}
				</select>
			</label>
			<label className="text-sm font-extrabold">Syllabus
				<select required className="field mt-1 font-normal" value={f.syllabus} onChange={set("syllabus")}>
					<option value="">Choose</option>
					{SYLLABI.map((c) => <option key={c}>{c}</option>)}
				</select>
			</label>
			<label className="text-sm font-extrabold sm:col-span-2">Phone (WhatsApp)
				<input required type="tel" inputMode="tel" autoComplete="tel" pattern="\+?[0-9 ]{8,16}" className="field mt-1 font-normal" value={f.phone} onChange={set("phone")} />
			</label>
			<button className="btn sm:col-span-2" disabled={state === "sending"}>
				{state === "sending" ? "Sending…" : "Book a free demo class"}
			</button>
			<p role="status" className="sm:col-span-2 text-sm text-center">
				{state === "done" && "Thank you. Our team will contact you to arrange the demo."}
				{state === "test" && "Test mode: nothing was sent."}
				{state === "error" && "Something went wrong. Please try again or message us on WhatsApp."}
				{(state === "idle" || state === "sending") && "Our team will contact you to arrange the demo."}
			</p>
		</form>
	);
}
