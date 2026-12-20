import { FORM_SUBMIT_URL } from "./api-config";
import { trackLead } from "./meta-pixel";

// Only the real domain writes to the enquiries sheet. Localhost and preview links are test mode.
export async function submitEnquiry(fields, source) {
	if (!/(^|\.)edstaq\.com$/.test(window.location.hostname)) {
		console.info("Test mode, not sent:", source);
		return { test: true };
	}
	const res = await fetch(`${FORM_SUBMIT_URL}?${new URLSearchParams(fields)}`);
	if (!res.ok) throw new Error("Submit failed");
	trackLead(source);
	return { test: false };
}
