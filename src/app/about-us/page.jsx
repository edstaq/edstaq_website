import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import JsonLd from "@/components/site/JsonLd";
import { meta } from "@/utils/metadata";

export const metadata = meta("About Us", "EDSTAQ is a 1:1 online tuition platform for classes 1 to 12, based in Angadipuram, Perinthalmanna, Kerala.", "about-us");

const blocks = [
	["Our mission", "To empower students at every stage by delivering accessible learning, connecting them with qualified educators, providing quality academic resources and guiding them toward purposeful careers."],
	["Our vision", "To be a trusted educational ecosystem that supports every student from foundational learning to career success."],
	["Who we teach", "Classes 1 to 10, Plus 1 and Plus 2. State, CBSE and ICSE. Classes are taught in Malayalam and English."],
	["How we teach", "One teacher and one student. Recall at the start, recap at the end, and revision reminders on day 1, 4 and 7."],
];

export default function AboutUs() {
	return (
		<>
			<JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.edstaq.com/" }, { "@type": "ListItem", position: 2, name: "About us", item: "https://www.edstaq.com/about-us" }] }} />
			<section className="wrap py-16 text-center">
				<p className="kicker">About EDSTAQ</p>
				<h1 className="rise mt-3 text-4xl sm:text-6xl font-extrabold">One student at a time</h1>
				<p className="mx-auto mt-5 max-w-2xl text-lg leading-8">EDSTAQ (Education Students Acquisition), founded in 2020, is a 1:1 online tuition platform based in Angadipuram, Perinthalmanna.</p>
			</section>
			<section className="wrap grid gap-6 md:grid-cols-2">
				{blocks.map(([t, d], i) => (
					<Reveal key={t} delay={(i % 2) * 120}><article className="card h-full"><h2 className="text-2xl font-extrabold">{t}</h2><p className="mt-3 leading-8">{d}</p></article></Reveal>
				))}
			</section>
			<section className="wrap py-16 text-center"><Link href="/#book" className="btn">Book a free demo class</Link></section>
		</>
	);
}
