"use client";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import TrackedLink from "@/components/common/TrackedLink";
import { WHATSAPP } from "@/lib/content";

export default function WhatsAppButton() {
	const [hello, setHello] = useState(false);
	useEffect(() => {
		const show = setTimeout(() => setHello(true), 4000);
		const hide = setTimeout(() => setHello(false), 11000);
		return () => {
			clearTimeout(show);
			clearTimeout(hide);
		};
	}, []);
	return (
		<div className="fixed bottom-5 right-4 z-50 flex items-center gap-3">
			<span aria-hidden className={`pointer-events-none rounded-2xl rounded-br-sm bg-white px-4 py-2 text-sm font-extrabold text-ink shadow-xl transition duration-500 ${hello ? "opacity-100" : "translate-x-3 opacity-0"}`}>
				Hi 👋 Ask us on WhatsApp
			</span>
			<TrackedLink source="whatsapp_click" href={WHATSAPP} target="_blank" aria-label="Chat on WhatsApp" className="wa">
				<FaWhatsapp size={34} />
			</TrackedLink>
		</div>
	);
}
