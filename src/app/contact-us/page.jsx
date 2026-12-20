import ContactForm from "@/components/site/ContactForm";
import JsonLd from "@/components/site/JsonLd";
import { PHONE, WHATSAPP } from "@/lib/content";
import { meta } from "@/utils/metadata";

export const metadata = meta("Contact Us", "Call or WhatsApp EDSTAQ on +91 7510 2040 21 to book a free demo class. Angadipuram, Perinthalmanna, Kerala.", "contact-us");

export default function Contact() {
	return (
		<section className="wrap grid items-start gap-10 py-16 lg:grid-cols-2">
			<JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.edstaq.com/" }, { "@type": "ListItem", position: 2, name: "Contact us", item: "https://www.edstaq.com/contact-us" }] }} />
			<div>
				<p className="kicker">Contact us</p>
				<h1 className="rise mt-3 text-4xl sm:text-5xl font-extrabold">Talk to the EDSTAQ team</h1>
				<p className="mt-5 text-lg leading-8">Questions about classes, a demo, or joining as a tutor: send a message or reach us directly.</p>
				<address className="mt-6 not-italic leading-9">
					Angadipuram, Perinthalmanna, Kerala 679321<br />
					<a href="tel:+917510204021" className="font-extrabold text-royal">{PHONE}</a><br />
					<a href="mailto:edstaq@gmail.com">edstaq@gmail.com</a><br />
					Mon–Sat, 9 am – 8 pm
				</address>
				<a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn mt-6">WhatsApp us</a>
				<p className="mt-8 font-extrabold">Follow us</p>
				<div className="mt-3 flex flex-wrap gap-3">
					{[["Instagram", "https://www.instagram.com/edstaq"], ["Facebook", "https://www.facebook.com/profile.php?id=61577742274256"], ["YouTube", "https://www.youtube.com/channel/UCanFTiiCZrc-A-vxpbsaC-g"]].map(([l, h]) => (
						<a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-full border-2 border-tint bg-white px-5 py-2 text-sm font-extrabold text-royal">{l}</a>
					))}
				</div>
			</div>
			<ContactForm />
		</section>
	);
}
