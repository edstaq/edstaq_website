"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { navData } from "@/lib/navigation";

const main = [
	{ label: "How it works", path: "/#how" },
	{ label: "For parents", path: "/#parents" },
	{ label: "About", path: "/about-us" },
	{ label: "Contact", path: "/contact-us" },
];
// Portal and assessment links come from the existing navigation list.
const more = navData.filter((n) => n.path.startsWith("http"));

export default function Header() {
	const menu = useRef(null);
	useEffect(() => {
		const close = (e) => {
			const el = menu.current;
			if (el.open && (!el.contains(e.target) || e.target.closest("a"))) el.open = false;
		};
		document.addEventListener("click", close);
		return () => document.removeEventListener("click", close);
	}, []);
	return (
		<header className="sticky top-0 z-40 bg-mist/90 backdrop-blur border-b border-tint">
			<div className="wrap flex items-center justify-between gap-3 py-3">
				<Link href="/" aria-label="EDSTAQ home">
					<Image src="/logo-mark-navy.svg" alt="EDSTAQ" width={1384} height={238} priority className="h-6 sm:h-7 w-auto" />
				</Link>
				<nav aria-label="Main" className="hidden lg:flex gap-8 text-[15px]">
					{main.map((l) => (
						<Link key={l.path} href={l.path} className="hover:text-royal">{l.label}</Link>
					))}
				</nav>
				<div className="flex items-center gap-2">
					<Link href="/#book" className="btn whitespace-nowrap !py-2.5 !px-4 text-sm">Free demo</Link>
					<details ref={menu} className="relative">
						<summary className="list-none cursor-pointer rounded-full border-2 border-tint px-3 py-2 font-extrabold text-sm">Menu</summary>
						<div className="absolute right-0 mt-3 w-60 rounded-2xl bg-white p-3 shadow-2xl">
							{[...main, ...more].map((l) => (
								<a key={l.path} href={l.path} className="block rounded-xl px-3 py-2 hover:bg-tint">{l.label}</a>
							))}
						</div>
					</details>
				</div>
			</div>
		</header>
	);
}
