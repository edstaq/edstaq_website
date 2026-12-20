"use client";
import { useEffect, useRef } from "react";

// Drifting "knowledge network": dots that link when close and lean towards the pointer.
export default function HeroBackground() {
	const ref = useRef(null);
	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas.getContext("2d");
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let w, h, dots, frame, visible = true, last = 0;
		const mouse = { x: -999, y: -999 };

		const resize = () => {
			const width = canvas.clientWidth;
			const height = canvas.clientHeight;
			if (width === w && height === h) return;
			const fresh = width !== w;
			w = width;
			h = height;
			const ratio = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = w * ratio;
			canvas.height = h * ratio;
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
			if (!fresh) return;
			dots = Array.from({ length: Math.min(90, Math.floor(w / 15)) }, () => ({
				x: Math.random() * w,
				y: Math.random() * h,
				vx: (Math.random() - 0.5) * 0.35,
				vy: (Math.random() - 0.5) * 0.35,
				r: Math.random() * 1.8 + 0.8,
				gold: Math.random() < 0.12,
			}));
		};

		const draw = () => {
			// Move by time passed, not per frame: phones draw faster while a finger is scrolling.
			const now = performance.now();
			const step = last ? Math.min((now - last) / (1000 / 60), 3) : 0;
			last = now;
			ctx.clearRect(0, 0, w, h);
			dots.forEach((d, i) => {
				d.x = (d.x + d.vx * step + w) % w;
				d.y = (d.y + d.vy * step + h) % h;
				for (let j = i + 1; j < dots.length; j++) {
					const e = dots[j];
					const dist = Math.hypot(d.x - e.x, d.y - e.y);
					if (dist > 120) continue;
					ctx.strokeStyle = `rgba(170,190,255,${0.22 * (1 - dist / 120)})`;
					ctx.beginPath();
					ctx.moveTo(d.x, d.y);
					ctx.lineTo(e.x, e.y);
					ctx.stroke();
				}
				const near = Math.hypot(d.x - mouse.x, d.y - mouse.y);
				if (near < 170) {
					ctx.strokeStyle = `rgba(255,200,61,${0.5 * (1 - near / 170)})`;
					ctx.beginPath();
					ctx.moveTo(d.x, d.y);
					ctx.lineTo(mouse.x, mouse.y);
					ctx.stroke();
				}
				ctx.fillStyle = d.gold ? "#ffc83d" : "rgba(220,228,255,.8)";
				ctx.beginPath();
				ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
				ctx.fill();
			});
			if (!still && visible) frame = requestAnimationFrame(draw);
		};

		const move = (e) => {
			if (e.pointerType !== "mouse") return; // a scrolling finger must not pull the dots
			const box = canvas.getBoundingClientRect();
			mouse.x = e.clientX - box.left;
			mouse.y = e.clientY - box.top;
		};
		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			cancelAnimationFrame(frame);
			last = 0;
			if (visible) draw();
		});
		const onResize = () => {
			resize();
			if (still) draw();
		};
		resize();
		io.observe(canvas);
		window.addEventListener("resize", onResize);
		window.addEventListener("pointermove", move);
		return () => {
			cancelAnimationFrame(frame);
			io.disconnect();
			window.removeEventListener("resize", onResize);
			window.removeEventListener("pointermove", move);
		};
	}, []);

	return (
		<div aria-hidden className="absolute inset-0 overflow-hidden">
			<span className="blob blob-a" />
			<span className="blob blob-b" />
			<span className="blob blob-c" />
			<span className="ring ring-a" />
			<span className="ring ring-b" />
			<canvas ref={ref} className="absolute inset-0 h-full w-full" />
		</div>
	);
}
