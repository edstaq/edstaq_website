"use client";
import { useEffect, useRef } from "react";

// Scroll progress bar, plus a soft light that follows the pointer across cards.
export default function Effects() {
	const bar = useRef(null);
	useEffect(() => {
		const scroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
		};
		const move = (e) => {
			const card = e.target.closest?.(".card");
			if (!card) return;
			const box = card.getBoundingClientRect();
			card.style.setProperty("--x", `${e.clientX - box.left}px`);
			card.style.setProperty("--y", `${e.clientY - box.top}px`);
		};
		scroll();
		window.addEventListener("scroll", scroll, { passive: true });
		window.addEventListener("pointermove", move);
		return () => {
			window.removeEventListener("scroll", scroll);
			window.removeEventListener("pointermove", move);
		};
	}, []);
	return <div ref={bar} aria-hidden className="fixed left-0 top-0 z-[60] h-1 w-full origin-left scale-x-0 bg-linear-to-r from-royal to-gold" />;
}
