"use client";
import { useState } from "react";
import { submitEnquiry } from "@/lib/submit";

const empty = { name: "", phone: "", place: "", message: "" };

export default function ContactForm() {
	const [f, setF] = useState(empty);
	const [state, setState] = useState("idle");
	const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

	async function send(e) {
		e.preventDefault();
		setState("sending");
		try {
			const { test } = await submitEnquiry(
				{ Name: f.name, Place: f.place, Email: "", Subject: "Website enquiry", Phone: f.phone, Message: f.message },
				"contact_form"
			);
			setState(test ? "test" : "done");
			setF(empty);
		} catch {
			setState("error");
		}
	}

	return (
		<form onSubmit={send} className="card grid gap-4">
			<label className="text-sm font-extrabold">Name
				<input required autoComplete="name" className="field mt-1 font-normal" value={f.name} onChange={set("name")} />
			</label>
			<label className="text-sm font-extrabold">Phone (WhatsApp)
				<input required type="tel" autoComplete="tel" pattern="\+?[0-9 ]{8,16}" className="field mt-1 font-normal" value={f.phone} onChange={set("phone")} />
			</label>
			<label className="text-sm font-extrabold">Place
				<input required className="field mt-1 font-normal" value={f.place} onChange={set("place")} />
			</label>
			<label className="text-sm font-extrabold">Message
				<textarea required rows="4" className="field mt-1 font-normal" value={f.message} onChange={set("message")} />
			</label>
			<button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
			<p role="status" className="text-sm text-center">
				{state === "done" && "Thank you. Our team will get back to you."}
				{state === "test" && "Test mode: nothing was sent."}
				{state === "error" && "Something went wrong. Please try again or message us on WhatsApp."}
			</p>
		</form>
	);
}
