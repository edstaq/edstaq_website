"use client";
import { useEffect, useRef } from "react";

export default function Reveal({ children, className = "", delay = 0 }) {
	const ref = useRef(null);
	useEffect(() => {
		const el = ref.current;
		if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
		el.classList.add("is-waiting");
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				el.classList.remove("is-waiting");
				io.disconnect();
			},
			{ threshold: 0.15 }
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return (
		<div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
			{children}
		</div>
	);
}
