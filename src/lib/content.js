// Page copy. Source: brand profile and the approved service answers. No fees, no unproven claims.
export const PHONE = "+91 7510 2040 21";
export const WHATSAPP =
	"https://wa.me/917510204021?text=" + encodeURIComponent("Hello, I would like to book a free demo class.");
export const MINI_ASSESSMENT =
	"https://edstaq-mini-assessment.vercel.app/?utm_source=website&utm_campaign=home&utm_content=assessment";

export const CLASSES = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Plus 1", "Plus 2"];
export const SYLLABI = ["State", "CBSE", "ICSE"];

export const faqs = [
	{ q: "What is EDSTAQ?", a: "EDSTAQ is a 1:1 online tuition platform for classes 1 to 12 (State, CBSE and ICSE), based in Angadipuram, Perinthalmanna, Kerala. Classes are live, with one teacher and one student, in Malayalam or English." },
	{ q: "Why one-to-one instead of a group class?", a: "The teacher works at your child's pace and answers doubts live. In a group, the class moves at the average pace, and quieter or slower children can get lost." },
	{ q: "Is the demo class really free?", a: "Yes. Try the teachers in free demo classes, then choose the one whose style suits your child." },
	{ q: "Can we choose the timing?", a: "Yes. Sessions are scheduled around the student's school and family time." },
	{ q: "What if the teacher does not suit my child?", a: "You can ask for a different teacher. Changing teacher is part of the service." },
	{ q: "What is the 147 method?", a: "We forget what we learn quickly unless we go back to it. The 147 method (part of Neurostaq) brings the topic back to the student 1, 4 and 7 days after each session, with reminders in the EDSTAQ app. It is built on spaced repetition and the forgetting curve." },
	{ q: "What can parents see?", a: "The teacher's review for each session, listening reports (how much attention the student gave) and progress reports from tests. A listening report shows engagement, not how much was understood." },
	{ q: "Are full class recordings available?", a: "No. The EDSTAQ app has teacher voice notes and short written notes for each session." },
];

// Parent testimonials, audio or video. Put files in public/testimonials/ and add them here ONLY after
// the parent has agreed. While this is empty, sample boxes show locally and on previews, never on the live site.
// { type: "audio" | "video", src: "/testimonials/name.mp3", poster: "/testimonials/name.jpg", name: "", about: "" }
export const testimonials = [
	// Parents' own voices (noise cleaned only). Confirm each parent agrees to the website before going live.
	{ type: "audio", src: "/testimonials/rayyan-mother.mp3", name: "Rayyan's mother", about: "Class 3. On her son's reading, in Malayalam." },
	{ type: "audio", src: "/testimonials/adwait-mother.mp3", name: "Adwait's mother", about: "On her son's Hindi grammar classes, in Malayalam." },
];
