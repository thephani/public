(() => {
	const root = document.documentElement;
	const system = window.matchMedia("(prefers-color-scheme: dark)");
	const key = "thephani-theme";
	let preference;
	let button;

	try {
		preference = localStorage.getItem(key);
	} catch {
		// Storage may be disabled. The toggle still works on this page.
	}

	function applyTheme() {
		const dark = preference ? preference === "dark" : system.matches;
		root.dataset.theme = dark ? "dark" : "light";
		if (button) {
			button.title = dark ? "Switch to light mode" : "Switch to dark mode";
			button.setAttribute("aria-label", button.title);
		}
	}

	// Set the palette before the first paint.
	applyTheme();
	system.addEventListener("change", applyTheme);
	window.addEventListener("storage", (event) => {
		if (event.key === key || event.key === null) {
			preference = event.newValue;
			applyTheme();
		}
	});

	document.addEventListener("DOMContentLoaded", () => {
		button = document.querySelector(".theme-toggle");
		button.innerHTML = `
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path class="moon" d="M21 13.2A9 9 0 0 1 10.8 3 9 9 0 1 0 21 13.2Z"/>
				<g class="sun">
					<circle cx="12" cy="12" r="4"/>
					<path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
				</g>
			</svg>`;
		applyTheme();
		button.hidden = false;
		button.addEventListener("click", () => {
			preference = root.dataset.theme === "dark" ? "light" : "dark";
			applyTheme();
			try {
				localStorage.setItem(key, preference);
			} catch {
				// Keep the in-memory preference.
			}
		});
	});
})();
