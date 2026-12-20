import Link from "next/link";

export default function NotFound() {
	return (
		<section className="wrap py-24 text-center">
			<p className="text-7xl font-extrabold text-royal">404</p>
			<h1 className="mt-4 text-2xl font-extrabold">This page is not here</h1>
			<Link href="/" className="btn mt-8">Go to home</Link>
		</section>
	);
}
