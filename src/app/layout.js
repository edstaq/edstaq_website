import { Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/site/JsonLd";
import SmoothScrollLayout from "@/components/common/SmoothScrollLayout";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import Effects from "@/components/site/Effects";
import Script from "next/script";
import { SITE } from "@/lib/seo-config";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
// Analytics and the Pixel load only on edstaq.com, never on localhost or preview links.
const LIVE_ONLY = "/(^|\\.)edstaq\\.com$/.test(location.hostname)";

// Google Analytics 4 (property "edstaq.com", stream "edstaq website")
const GA_ID = "G-EVPB0YYXWY";

export const metadata = {
	metadataBase: new URL(SITE.url),
	title: {
		default: "1:1 Online Tuition in Kerala | EDSTAQ",
		template: `%s | ${SITE.name}`,
	},
	description: SITE.desc,
	applicationName: SITE.siteName,
	alternates: {
		canonical: "/",
	},
	verification: {
		// Two Search Console owners: the original one, and EDSTAQ's own account (added 2026-11-10)
		google: [
			"ellmOUzPR6ldQ_EK-E75TexiM3bmRxJGQj2N_kYm6Do",
			"QXyYNsnJwSuxPweS7050GnPuCa3eiLGsumyjiVbVhAo",
		],
	},
	openGraph: {
		title: SITE.name,
		description: SITE.desc,
		url: SITE.url,
		siteName: SITE.siteName,
		images: [
			{
				url: `${SITE.url}api/og?title=${encodeURIComponent(
					SITE.name
				)}&description=${encodeURIComponent(SITE.desc)}`,
				width: 1200,
				height: 630,
				alt: SITE.name,
			},
		],
		locale: "en_IN",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: SITE.name,
		description: SITE.desc,
		creator: SITE.twitter,
		images: [
			`${SITE.url}api/og?title=${encodeURIComponent(
				SITE.name
			)}&description=${encodeURIComponent(SITE.desc)}`,
		],
	},
	// icons: {
	// 	icon: "/favicon.ico",
	// },
	robots: {
		index: true,
		follow: true,
	},
};

const organisation = {
	"@context": "https://schema.org",
	"@type": "EducationalOrganization",
	name: "EDSTAQ",
	url: SITE.url,
	logo: `${SITE.url}logo-nav.png`,
	description: SITE.desc,
	knowsLanguage: ["ml", "en"],
	knowsAbout: ["1:1 online tuition", "Kerala State syllabus", "CBSE", "ICSE", "Spaced repetition"],
	contactPoint: { "@type": "ContactPoint", telephone: "+917510204021", contactType: "admissions", areaServed: "IN", availableLanguage: ["Malayalam", "English"] },
	telephone: "+917510204021",
	email: "edstaq@gmail.com",
	address: { "@type": "PostalAddress", addressLocality: "Angadipuram, Perinthalmanna", addressRegion: "Kerala", postalCode: "679321", addressCountry: "IN" },
	areaServed: ["Malappuram", "Palakkad", "Thrissur", "Kozhikode", "Kerala"],
	openingHours: "Mo-Sa 09:00-20:00",
	sameAs: ["https://www.instagram.com/edstaq", "https://www.youtube.com/channel/UCanFTiiCZrc-A-vxpbsaC-g", "https://www.facebook.com/profile.php?id=61577742274256", "https://www.linkedin.com/company/edstaq/", "https://x.com/edstaq", "https://www.threads.com/@edstaq"],
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body className={`${nunito.variable} font-sans antialiased`}>
				{process.env.VERCEL_ENV === "production" && (
					<noscript>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
					</noscript>
				)}
				<JsonLd data={organisation} />
				<Header />
				<main className="min-h-screen">{children}</main>
				<Footer />
				<WhatsAppButton />
				<Effects />
				<SmoothScrollLayout />
				<Script id="ga4-init" strategy="afterInteractive">
					{`if (${LIVE_ONLY}) {
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('js', new Date());gtag('config', '${GA_ID}');}`}
				</Script>
				{/* Meta Pixel (Facebook/Instagram ads measurement) */}
				<Script id="meta-pixel" strategy="afterInteractive">
					{`if (${LIVE_ONLY}) {
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set', 'autoConfig', false, '${META_PIXEL_ID}');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');}`}
				</Script>
			</body>
		</html>
	);
}
