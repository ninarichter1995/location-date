/* Seitennavigation und Anzeige der passenden Inhaltsseite */
(() => {
    /* Farbmodus mit heller Voreinstellung und gespeicherter Auswahl */
    const themeToggle = document.getElementById("theme-toggle");
    const themeToggleLabel = themeToggle.querySelector(".theme-toggle-label");
    const themeToggleIcon = themeToggle.querySelector(".theme-toggle-icon");
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const themeStorageKey = "ehrenveedel-theme-v2";
    let initialTheme = "light";

    try {
        const savedTheme = window.localStorage.getItem(themeStorageKey);
        if (savedTheme === "light" || savedTheme === "dark") {
            initialTheme = savedTheme;
        }
    } catch (error) {
        console.error("Die gespeicherte Designauswahl konnte nicht geladen werden.", error);
    }

    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.documentElement.dataset.theme = theme;
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggleLabel.textContent = isDark ? "Hellmodus" : "Dark Mode";
        themeToggleIcon.textContent = isDark ? "☀" : "☾";
        themeToggle.setAttribute("aria-label", isDark ? "Hellmodus aktivieren" : "Dark Mode aktivieren");
        themeToggle.title = isDark ? "Hellmodus aktivieren" : "Dark Mode aktivieren";
        themeColorMeta.content = isDark ? "#222326" : "#ffffff";
    }

    applyTheme(initialTheme);

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);

        try {
            window.localStorage.setItem(themeStorageKey, nextTheme);
        } catch (error) {
            console.error("Die Designauswahl konnte nicht gespeichert werden.", error);
        }
    });

    const pages = Array.from(document.querySelectorAll(".page-section"));
    const navigationLinks = Array.from(document.querySelectorAll(".desktop-nav a, .mobile-toolbar a"));
    const headerInner = document.querySelector(".header-inner");
    const menuToggle = document.getElementById("menu-toggle");

    function closeMobileMenu() {
        headerInner.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menü öffnen");
    }

    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    menuToggle.addEventListener("click", () => {
        const isOpen = headerInner.classList.toggle("menu-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
    });

    function showPage() {
        const pageId = window.location.hash.slice(1) || "start";
        const requestedTarget = document.getElementById(pageId);
        const activePage = pages.find((page) => page.id === pageId)
            || pages.find((page) => requestedTarget && page.contains(requestedTarget))
            || pages[0];
        const activeId = activePage.id;

        pages.forEach((page) => {
            const isActive = page === activePage;
            page.hidden = !isActive;
            page.classList.toggle("is-active", isActive);
        });

        navigationLinks.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-current", isCurrent);

            if (isCurrent) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        document.title = `${activePage.dataset.pageTitle} · Am Alten Güterbahnhof`;
        closeMobileMenu();
        if (requestedTarget && requestedTarget !== activePage) {
            requestedTarget.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    window.addEventListener("hashchange", showPage);
    showPage();

    /* Wochenübersicht aus den bestätigten Terminen aufbauen */
    const weekDays = document.getElementById("week-days");
    const weekSummary = document.getElementById("week-summary");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekEvents = Array.from(
        document.querySelectorAll("#termine .event-card[data-event-categories]")
    ).map((card) => ({
        card,
        date: card.querySelector(".event-date[datetime]")?.dateTime
    })).filter((event) => event.date);
    const recurringEvents = Array.from(
        document.querySelectorAll("#termine [data-event-weekday]")
    ).map((card) => ({
        card,
        weekday: Number(card.dataset.eventWeekday),
        url: card.dataset.eventUrl
    }));
    const asLocalDate = (date) => {
        const [year, month, day] = date.split("-").map(Number);
        return new Date(year, month - 1, day);
    };
    const dateKeyFor = (date) => [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
    const upcomingRecurringEvents = recurringEvents.map((event) => {
        const nextDate = new Date(today);
        const daysUntil = (event.weekday - today.getDay() + 7) % 7;
        nextDate.setDate(nextDate.getDate() + daysUntil);
        return { ...event, date: dateKeyFor(nextDate) };
    });
    const upcomingEvents = [...weekEvents, ...upcomingRecurringEvents]
        .filter((event) => asLocalDate(event.date) >= today)
        .sort((first, second) => first.date.localeCompare(second.date));
    const nextEventWhen = document.getElementById("next-event-when");
    const nextEventDetail = document.getElementById("next-event-detail");
    const housingCount = document.getElementById("housing-count");
    const groupCount = document.getElementById("group-count");
    const whatsappGroupCount = document.getElementById("gruppen").dataset.whatsappGroupCount;

    if (upcomingEvents.length) {
        const nextEvent = upcomingEvents[0];
        const dayDifference = Math.round((asLocalDate(nextEvent.date) - today) / 86400000);
        nextEventWhen.textContent = dayDifference === 0
            ? "Heute"
            : dayDifference === 1
                ? "Morgen"
                : `In ${dayDifference} Tagen`;

        const title = nextEvent.card.querySelector("h3")?.textContent.trim();
        const details = (
            nextEvent.card.querySelector(".event-copy p")
            || nextEvent.card.querySelector("p")
        )?.textContent.trim();
        nextEventDetail.textContent = [title, details].filter(Boolean).join(" · ");
    } else {
        nextEventWhen.textContent = "Termine";
        nextEventDetail.textContent = "Zurzeit ist kein Termin eingetragen.";
    }

    housingCount.textContent = `${document.querySelectorAll("#wohnen .simple-card").length} Themen`;
    groupCount.textContent = `${whatsappGroupCount} Gruppen`;

    let weekEventCount = 0;

    for (let offset = 0; offset < 7; offset += 1) {
        const date = new Date(today);
        date.setDate(today.getDate() + offset);
        const dateKey = dateKeyFor(date);
        const dayEvents = [
            ...weekEvents.filter((event) => event.date === dateKey),
            ...recurringEvents
                .filter((event) => event.weekday === date.getDay())
                .map((event) => ({ ...event, date: dateKey }))
        ];
        const day = document.createElement("li");
        const weekday = document.createElement("span");
        const number = document.createElement("span");

        day.className = "week-day";
        if (offset === 0) {
            day.classList.add("is-today");
        }
        if (dayEvents.length) {
            day.classList.add("has-event");
            weekEventCount += dayEvents.length;
        }

        weekday.className = "week-day-label";
        weekday.textContent = offset === 0
            ? "Heute"
            : new Intl.DateTimeFormat("de-DE", { weekday: "short" })
                .format(date)
                .replace(/\.$/, "");
        number.className = "week-day-number";
        number.textContent = String(date.getDate());
        day.append(weekday, number);

        if (dayEvents.length) {
            dayEvents.forEach(({ card, url }) => {
                const eventLink = document.createElement("a");
                const title = card.querySelector("h3");
                eventLink.className = "week-day-event";
                eventLink.href = url || "#termine";
                eventLink.textContent = title ? title.textContent.trim() : "Termin ansehen";
                day.append(eventLink);
            });
        } else {
            const note = document.createElement("span");
            note.className = "week-day-note";
            note.textContent = "frei";
            day.append(note);
        }

        weekDays.append(day);
    }

    weekSummary.textContent = weekEventCount
        ? ""
        : "In den nächsten sieben Tagen ist kein Termin eingetragen.";

    /* Themenfilter für Termine mit einzelnem und gemeinsamem Zurücksetzen */
    const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
    const filterReset = document.getElementById("filter-reset");
    const filterStatus = document.getElementById("filter-status");
    const filterableCards = Array.from(document.querySelectorAll(
        "#termine .event-card[data-event-categories], #termine .simple-card[data-event-categories]"
    ));
    const eventGroups = Array.from(document.querySelectorAll(".event-filter-group"));
    const activeFilters = new Set();

    function updateEventFilters() {
        filterButtons.forEach((button) => {
            const isActive = activeFilters.has(button.dataset.filter);
            button.setAttribute("aria-pressed", String(isActive));
        });

        filterReset.hidden = activeFilters.size === 0;

        filterableCards.forEach((card) => {
            const categories = card.dataset.eventCategories.split(/\s+/);
            const isVisible = activeFilters.size === 0
                || categories.some((category) => activeFilters.has(category));
            card.hidden = !isVisible;
        });

        eventGroups.forEach((group) => {
            const hasVisibleEvents = group.querySelector("[data-event-categories]:not([hidden])");
            group.hidden = !hasVisibleEvents && !group.contains(filterReset);
        });

        if (activeFilters.size === 0) {
            filterStatus.textContent = "";
            return;
        }

        const visibleCount = filterableCards.filter((card) => !card.hidden).length;
        filterStatus.textContent = visibleCount
            ? `${visibleCount} ${visibleCount === 1 ? "Termin" : "Termine"} gefunden.`
            : "Für diese Themen sind derzeit keine Termine eingetragen.";
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const category = button.dataset.filter;

            if (activeFilters.has(category)) {
                activeFilters.delete(category);
            } else {
                activeFilters.add(category);
            }

            updateEventFilters();
        });
    });

    filterReset.addEventListener("click", () => {
        activeFilters.clear();
        updateEventFilters();
        filterButtons[0]?.focus();
    });

    /* Suche in veröffentlichten Portalbereichen */
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");
    const searchSummary = document.getElementById("search-summary");
    const searchResults = document.getElementById("search-results");
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const query = searchInput.value.trim();
        const normalizedQuery = query.toLocaleLowerCase("de");

        searchResults.replaceChildren();

        if (!query) {
            searchSummary.textContent = "Bitte gib einen Suchbegriff ein.";
            window.location.hash = "suche";
            searchInput.focus();
            return;
        }

        const matches = pages
            .filter((page) => !["suche", "recht"].includes(page.id))
            .flatMap((page) => {
                const matchingCards = Array.from(
                    page.querySelectorAll(".feature-card, .simple-card, .event-card, .notice-card, .group-card")
                ).filter((card) =>
                    card.textContent.toLocaleLowerCase("de").includes(normalizedQuery)
                );

                return matchingCards.map((card) => ({
                    page,
                    title: card.querySelector("h2, h3, strong")?.textContent.trim()
                        || card.textContent.trim().slice(0, 80),
                    excerpt: card.textContent.trim().replace(/\s+/g, " ").slice(0, 150)
                }));
            });

        searchSummary.textContent = matches.length
            ? `${matches.length} ${matches.length === 1 ? "Ergebnis" : "Ergebnisse"} für „${query}“`
            : `Keine Ergebnisse für „${query}“ gefunden.`;

        matches.forEach(({ page, title, excerpt }) => {
            const result = document.createElement("a");
            const resultTitle = document.createElement("strong");
            const resultExcerpt = document.createElement("span");

            result.className = "search-result";
            result.href = `#${page.id}`;
            resultTitle.textContent = title;
            resultExcerpt.textContent = `${page.dataset.pageTitle} · ${excerpt}`;
            result.append(resultTitle, resultExcerpt);
            searchResults.append(result);
        });

        window.location.hash = "suche";
    });

})();
