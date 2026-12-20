import Image from "next/image";
import Link from "next/link";
import { linkSet2 } from "@/lib/navigation";
import { PHONE } from "@/lib/content";

const social = [
	["Instagram", "https://www.instagram.com/edstaq"],
	["Facebook", "https://www.facebook.com/profile.php?id=61577742274256"],
	["YouTube", "https://www.youtube.com/channel/UCanFTiiCZrc-A-vxpbsaC-g"],
	["LinkedIn", "https://www.linkedin.com/company/edstaq/"],
	["X", "https://x.com/edstaq"],
	["Threads", "https://www.threads.com/@edstaq"],
];
const pages = [
	["About us", "/about-us"],
	["Contact us", "/contact-us"],
	["Privacy policy", "/privacy-policy"],
	["Terms of service", "/terms-of-service"],
];

export default function Footer() {
	return (
		<footer className="relative bg-ink text-tint">
			{/* The hero's wave, turned over, as the top edge */}
			<svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute -top-px h-16 w-full -scale-y-100 text-mist"><path fill="currentColor" d="M0 50 C 240 100 480 0 720 40 S 1200 90 1440 30 V90 H0Z" /></svg>
			<div className="wrap grid gap-10 pt-24 pb-14 md:grid-cols-4">
				<div>
					<Image src="/logo-mark-white.svg" alt="EDSTAQ" width={1384} height={238} className="h-8 w-auto" />
					<p className="mt-4 text-sm leading-7">1:1 online tuition for classes 1 to 12. State, CBSE and ICSE.</p>
				</div>
				<address className="not-italic text-sm leading-7">
					<b className="block text-white mb-2">Contact</b>
					Angadipuram, Perinthalmanna, Kerala 679321
					<br /><a href="tel:+917510204021">{PHONE}</a>
					<br /><a href="mailto:edstaq@gmail.com">edstaq@gmail.com</a>
					<br />Mon–Sat, 9 am – 8 pm
				</address>
				<div className="text-sm leading-7">
					<b className="block text-white mb-2">Pages</b>
					{pages.map(([l, h]) => <Link key={h} href={h} className="block hover:underline">{l}</Link>)}
					{linkSet2.map((l) => <a key={l.path} href={l.path} target="_blank" rel="noreferrer" className="block hover:underline">{l.label}</a>)}
				</div>
				<div className="text-sm leading-7">
					<b className="block text-white mb-2">Follow</b>
					{social.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="block hover:underline">{l}</a>)}
					<a href="https://play.google.com/store/apps/details?id=com.asrgroup.cuguide" target="_blank" rel="noreferrer">
						<Image src="/playstore.png" alt="Get it on Google Play" width={207} height={65} className="mt-3 w-32" />
					</a>
				</div>
			</div>
			<div className="wrap border-t border-white/15 py-5 text-xs">© 2026 EDSTAQ. All rights reserved.</div>
		</footer>
	);
}
