// Load page with optional init function
function loadPage(pageUrl, initFunc = null) {
    const main = document.querySelector("#main-content");

    fetch(pageUrl)
        .then(res => res.text())
        .then(html => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, "text/html");

            // Keep the dashboard home (and its charts) so we can return to it
            if (!homeNodes) homeNodes = Array.from(main.childNodes);
            main.innerHTML = "";
            Array.from(doc.body.children).forEach(el => main.appendChild(el));

            // Run page-specific JS
            if (initFunc && typeof initFunc === "function") initFunc(main);

            // Always initialize mobile hamburger for ANY page
            initializeMobileMenu();
            afterNavigate();
        })
        .catch(err => console.error("Error loading page:", err));
}


let homeNodes = null;

function afterNavigate() {
    document.querySelector(".main-area").scrollTop = 0;
    if (window.innerWidth <= 768) document.querySelector(".sidebar-close").click();
}

document.addEventListener("click", (e) => {
    // Sidebar: whole row is clickable (not only the text), "Dashboard" goes home
    const row = e.target.closest(".sidebar > ul > li:not(.has-dropdown):not(.sidebar-heading)");
    if (row) {
        const link = row.querySelector("span[onclick]");
        if (link && e.target !== link) link.click();
        if (!link) {
            if (homeNodes) document.querySelector("#main-content").replaceChildren(...homeNodes);
            afterNavigate();
        }
    }

    // Outlook page menu (its inline script does not run when loaded inside the dashboard)
    const menu = document.querySelector("#main-content #sidebar-menu");
    if (menu) {
        if (e.target.closest("#hamburger")) menu.classList.toggle("open");
        else if (!menu.contains(e.target)) menu.classList.remove("open");
    }
});
