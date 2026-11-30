/* Seitennavigation und Anzeige der passenden Inhaltsseite */
(() => {
    const translations = new Map(Object.entries({
        "Hauptnavigation": "Main navigation",
        "Menü öffnen": "Open menu",
        "Menü schließen": "Close menu",
        "Mobilnavigation": "Mobile navigation",
        "Portal durchsuchen": "Search the portal",
        "Was suchst du?": "What are you looking for?",
        "Suchen": "Search",
        "Startseite": "Home",
        "Start": "Home",
        "Wohnen": "Living",
        "Gemeinschaft": "Community",
        "Gruppen und Kontakt": "Groups and contact",
        "Termine": "Events",
        "Gruppen": "Groups",
        "Am Alten Güterbahnhof – Startseite": "The Old Freight Yard — Home",
        "Gemeinschaft und Familienangebote": "Community and family activities",
        "Rote Backsteinfassade mit Balkonen und blauem Himmel": "Red brick facade with balconies under a blue sky",
        "Dein Viertel.": "Your neighbourhood.",
        "Ein digitaler Treffpunkt für Nachbarschaft, Alltag und gemeinsame Ideen im Ehrenveedel.": "A digital meeting place for neighbourhood life, everyday matters and shared ideas in Ehrenveedel.",
        "Termine ansehen": "View events",
        "Gruppen entdecken": "Explore groups",
        "Auf einen Blick": "At a glance",
        "Direkteinstieg": "Quick links",
        "Aktuelle Veranstaltungen und Begegnungen am Alten Güterbahnhof.": "Current events and opportunities to meet at the Old Freight Yard.",
        "Themen": "Topics",
        "Was tut sich im Quartier? Müll, Bau, Spielplatz und Grundstücke.": "What is happening in the neighbourhood? Waste, construction, the playground and land.",
        "Zum Quartier": "Explore the neighbourhood",
        "Wie komme ich in eine Gruppe? Beitritt über WhatsApp.": "How do I join a group? Join via WhatsApp.",
        "Diese Woche": "This week",
        "Alle Termine": "All events",
        "Termine der nächsten sieben Tage": "Events over the next seven days",
        "Nachbarschaft beginnt mit Hallo.": "Neighbourhood starts with hello.",
        "Die Gruppen laufen über WhatsApp. Du bekommst einen Beitrittslink oder fragst eine Ansprechperson.": "The groups use WhatsApp. You can get an invitation link or ask a contact person.",
        "So kommst du in eine Gruppe": "How to join a group",
        "Zur Gemeinschaft: erfahren, wie du einer Gruppe beitreten kannst": "Visit the community page to find out how to join a group",
        "Auch für Familien": "For families too",
        "Feste und Mitmachangebote für Kinder entdecken – Themenfilter „Für Kinder & Familien“": "Discover family events and activities for children — choose the “For children & families” filter",
        "Ein Ort. Viele Geschichten.": "One place. Many stories.",
        "Was unser Viertel ausmacht, entsteht zwischen den Häusern – durch Begegnungen, Ideen und Menschen, die es gemeinsam gestalten.": "What makes our neighbourhood special happens between the buildings — through encounters, ideas and the people who shape it together.",
        "Zusammenkommen": "Coming together",
        "Was im Viertel passiert – von gemeinsamen Essen bis zu Aktionen für Groß und Klein.": "What's happening in the neighbourhood — from shared meals to activities for all ages.",
        "Termine im Überblick": "Events overview",
        "Nachbarinnen und Nachbarn treffen sich am Ausschank des Kwartierwerks": "Neighbours meeting at the Kwartierwerk drinks counter",
        "Diese Woche und demnächst": "This week and coming up",
        "Termine nach Thema filtern": "Filter events by topic",
        "Feste & Treffen": "Events & meet-ups",
        "Für Kinder & Familien": "For children & families",
        "Zum Mitmachen": "Get involved",
        "Sport & Bewegung": "Sports & exercise",
        "Kultur & Kreatives": "Arts & crafts",
        "Filter löschen": "Clear filters",
        "DEZ": "DEC",
        "Nachbarschaft": "Neighbourhood",
        "Glühweinwanderung": "Mulled wine walk",
        "12.12.2026 · ab 17 Uhr": "12 Dec 2026 · from 5 pm",
        "Verschenken": "Free items",
        "Zu verschenken: Black Friday im Ehrenveedel": "Giveaway: Black Friday in Ehrenveedel",
        "27.11.2026 · ab 14 Uhr": "27 Nov 2026 · from 2 pm",
        "Im Hof": "In the courtyard",
        "Beendet": "Ended",
        "Wiederkehrende Termine": "Recurring events",
        "Jeden Donnerstag": "Every Thursday",
        "Tischlein deck dich": "Dinner is served",
        "Gemeinsames Essen | 05.09.2026 ab 17:00 Uhr": "Shared meal | 5 Sep 2026 from 5:00 pm",
        "Kürbisschnitzen & Halloween": "Pumpkin carving & Halloween",
        "Saisonale Veranstaltung | 17. 10.2026 um 15:00 Uhr": "Seasonal event | 17 Oct 2026 at 3:00 pm",
        "Kalender & vergangene Termine": "Calendar & past events",
        "Kalenderansicht und Archiv werden ergänzt, sobald bestätigte Termine vorliegen.": "A calendar and archive will be added once events are confirmed.",
        "Stöbern im Kwartier Werk": "Browse Kwartierwerk events",
        "Gut zusammenleben": "Living well together",
        "Rund ums Wohnen": "Living",
        "Praktische Informationen zu unserem Haus, dem Viertel und seiner Entwicklung.": "Practical information about our homes, neighbourhood and how it is developing.",
        "Jetzt anfragen": "Make an enquiry",
        "Grüner Hauseingang im Ehrenveedel": "Green entrance in Ehrenveedel",
        "Müll & Straßenreinigung": "Waste & street cleaning",
        "Wann kommt die Müllabfuhr? Wann erfolgt die Straßenreinigung?": "When is waste collected? When are the streets cleaned?",
        "Zu den Terminen": "View collection dates",
        "Baufortschritt": "Construction progress",
        "Informationen zur Entwicklung und zum aktuellen Stand.": "Information about the development and current progress.",
        "Jetzt Informationen sichern": "Get updates",
        "Spielplatz": "Playground",
        "Abnahme und Fertigstellung.": "Inspection and completion.",
        "Fertiggestellt am 23.04.2024": "Completed on 23 Apr 2024",
        "Grundstücke & Ausbau": "Land & development",
        "Vorderes Grundstück und Ostspitze.": "Front plot and eastern tip.",
        "Zum Planungsstand": "View the planning status",
        "Wen frage ich bei Mängeln?": "Who should I contact about a problem?",
        "Im Veedel": "In the neighbourhood",
        "Herr Jungbluth, Hausmeister": "Mr Jungbluth, caretaker",
        "Jetzt anrufen": "Call now",
        "Kontakt Aachener": "Contact Aachener",
        "Telefon:": "Phone:",
        "E-Mail:": "Email:",
        "Postfach": "P.O. Box",
        "In Verbindung bleiben": "Stay connected",
        "Gruppen & Kontakt": "Groups & contact",
        "Finde Menschen mit ähnlichen Interessen und komm unkompliziert in Kontakt.": "Meet people with similar interests and connect easily.",
        "Innenhof mit Spiel- und Begegnungsflächen zwischen den Wohnhäusern": "Courtyard with play and gathering spaces between the homes",
        "Einer Gruppe beitreten": "Join a group",
        "Parkplatz Sharing": "Parking space sharing",
        "Teilen und Finden im Viertel": "Share and find a space in the neighbourhood",
        "Zum Beitrittslink": "Get an invitation link",
        "Ehrenveedel Community": "Ehrenveedel community",
        "Austausch in der Nachbarschaft": "Connect with neighbours",
        "Yoga im Ehrenveedel": "Yoga in Ehrenveedel",
        "Gemeinsam bewegen und entspannen": "Move and relax together",
        "Garten & Balkon": "Garden & balcony",
        "Grünes gemeinsam gestalten": "Create green spaces together",
        "In WhatsApp gibt es insgesamt 35 Gruppen. Für den Beitritt bekommst du einen Link oder fragst eine Ansprechperson.": "There are 35 WhatsApp groups in total. To join, get a link or ask a contact person.",
        "Zu allen Gruppen": "Browse all groups",
        "Ansprechpersonen": "Contact people",
        "Im Ehrenveedel": "In Ehrenveedel",
        "Mitreden bei der Entwicklung": "Have your say in the development",
        "Verwaltungsbeirat": "Residents' advisory board",
        "Parken, Hilfe und Tauschen": "Parking, help & sharing",
        "Noch mehr Miteinander": "More ways to connect",
        "Parken, Hilfe und Tauschen – entdecke weitere Möglichkeiten in der Nachbarschaft.": "Discover more ways to connect with neighbours through parking, helping and sharing.",
        "Jetzt entdecken": "Explore now",
        "Geben & Nehmen": "Give & take",
        "Parken, Helfen, Tauschen": "Parking, helping, sharing",
        "Was wir miteinander teilen, macht unser Viertel lebendig.": "Sharing with one another brings our neighbourhood to life.",
        "Dieser Bereich ist noch nicht verfügbar. Parkplätze, Hilfe und Tauschen laufen bis dahin weiter über die WhatsApp-Gruppen.": "This section is not available yet. Until then, parking, help and sharing are organised through the WhatsApp groups.",
        "Zu den Gruppen": "Go to groups",
        "Parkplatz teilen": "Share a parking space",
        "Parkplatz suchen oder anbieten.": "Find or offer a parking space.",
        "Bereich noch nicht verfügbar": "Section not available yet",
        "Hilfe anbieten": "Offer help",
        "Unterstützung anbieten oder nach Hilfe fragen.": "Offer support or ask for help.",
        "Tauschen & Verschenken": "Swap & give away",
        "Sachen, Pflanzen und mehr weitergeben.": "Pass on items, plants and more.",
        "Gemeinsam aktiv": "Get active together",
        "Gemeinsame Aktivitäten in der Nachbarschaft.": "Activities to enjoy together in the neighbourhood.",
        "Alles im Blick": "Everything at a glance",
        "Suche": "Search",
        "Gib einen Suchbegriff ein, um das Portal zu durchsuchen.": "Enter a search term to search the portal.",
        "Rechtliches": "Legal information",
        "Transparent & erreichbar": "Transparent & contactable",
        "Über das Portal": "About the portal",
        "Wer pflegt dieses Portal?": "Who maintains this portal?",
        "Nina Richter für das Studienprojekt": "Nina Richter for the student project",
        "Dozent: Richard Jungkunz": "Lecturer: Richard Jungkunz",
        "Impressum": "Legal notice",
        "Angaben gemäß § 5 DDG": "Information pursuant to Section 5 DDG",
        "Projektname:": "Project name:",
        "Verantwortlich für den Inhalt:": "Responsible for the content:",
        "Studiengang:": "Degree programme:",
        "Master Produktdesign und Prozessentwicklung": "Master's in Product Design and Process Development",
        "Kontakt:": "Contact:",
        "Zweck der Website": "Purpose of the website",
        "Diese Website wurde im Rahmen eines universitären Webentwicklungsprojekts an der Köln International School of Design (KISD) erstellt. Sie beschäftigt sich mit der Community rund um den Alten Güterbahnhof in Köln-Ehrenfeld und dient akademischen sowie nicht-kommerziellen Zwecken.": "This website was created as part of a university web development project at the Köln International School of Design (KISD). It focuses on the community around the Old Freight Yard in Cologne-Ehrenfeld and is for academic and non-commercial purposes.",
        "Haftung für Inhalte": "Liability for content",
        "Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird jedoch keine Gewähr übernommen.": "The content of this website has been prepared with the greatest care. However, no guarantee is given as to its accuracy, completeness or currency.",
        "Urheberrecht": "Copyright",
        "Die durch die Projektverantwortliche erstellten Inhalte und Werke auf dieser Website unterliegen dem deutschen Urheberrecht. Eine Verwendung außerhalb der gesetzlichen Grenzen bedarf der vorherigen Zustimmung der jeweiligen Urheber.": "Content and works on this website created by the project lead are subject to German copyright law. Any use beyond the limits of the law requires prior consent from the respective rights holders.",
        "Stand:": "Last updated:",
        "Datenschutz": "Privacy policy",
        "1. Allgemeine Hinweise": "1. General information",
        "Diese Website ist ein studentisches Webentwicklungsprojekt der Köln International School of Design (KISD). Der Schutz personenbezogener Daten wird ernst genommen. Die Website dient ausschließlich akademischen und nicht-kommerziellen Zwecken.": "This website is a student web development project at the Köln International School of Design (KISD). The protection of personal data is taken seriously. The website is for academic and non-commercial purposes only.",
        "2. Hosting": "2. Hosting",
        "Die Website wird über Microsoft Azure Static Web Apps gehostet. Anbieter ist Microsoft. Im Rahmen des Hostings können technisch notwendige Daten, beispielsweise IP-Adressen und Zugriffsdaten, verarbeitet werden.": "The website is hosted using Microsoft Azure Static Web Apps. The provider is Microsoft. As part of hosting, technically necessary data such as IP addresses and access data may be processed.",
        "Weitere Informationen zum Datenschutz bei Microsoft finden sich unter:": "Further information about Microsoft's privacy practices is available at:",
        "3. Passwortschutz": "3. Password protection",
        "Der Zugriff auf die Website ist durch ein Passwort beschränkt. Die Zugangsdaten sind ausschließlich für den vorgesehenen Nutzerkreis bestimmt.": "Access to the website is password-protected. The login details are intended exclusively for the designated group of users.",
        "4. Cookies und Tracking": "4. Cookies and tracking",
        "Es werden keine Analyse- oder Marketing-Tools eingesetzt. Sofern keine zusätzlichen Cookies oder Tracking-Dienste eingebunden sind, findet kein entsprechendes Tracking statt.": "No analytics or marketing tools are used. Unless additional cookies or tracking services are added, no such tracking takes place.",
        "5. Kontakt": "5. Contact",
        "Bei Fragen zum Datenschutz kannst du dich an folgende Kontaktadresse wenden:": "If you have questions about privacy, you can contact:",
        "November 2026": "November 2026"
    }));
    const metaDescription = document.querySelector('meta[name="description"]');
    const metaDescriptionSource = metaDescription.content;
    translations.set(
        metaDescriptionSource,
        "The neighbourhood portal for Ehrenveedel at the Old Freight Yard in Cologne-Ehrenfeld, 50825."
    );
    const languageStorageKey = "ehrenveedel-language-v1";
    let currentLanguage = "de";

    try {
        const savedLanguage = window.localStorage.getItem(languageStorageKey);
        if (savedLanguage === "de" || savedLanguage === "en") {
            currentLanguage = savedLanguage;
        }
    } catch (error) {
        console.error("Die gespeicherte Sprachauswahl konnte nicht geladen werden.", error);
    }

    const textNodes = [];
    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (textWalker.nextNode()) {
        textNodes.push({ node: textWalker.currentNode, source: textWalker.currentNode.nodeValue });
    }

    const translatedAttributes = [];
    const attributeNames = ["aria-label", "aria-roledescription", "alt", "placeholder"];
    document.body.querySelectorAll("*").forEach((element) => {
        attributeNames.forEach((attributeName) => {
            const value = element.getAttribute(attributeName);
            if (value) {
                translatedAttributes.push({ element, attributeName, source: value });
            }
        });
    });

    function translateValue(source, language) {
        if (language === "de") {
            return source;
        }

        const leadingWhitespace = source.match(/^\s*/)[0];
        const trailingWhitespace = source.match(/\s*$/)[0];
        const key = source.trim();
        const translation = translations.get(key);
        return translation
            ? `${leadingWhitespace}${translation}${trailingWhitespace}`
            : source;
    }

    function translateStaticContent(language) {
        currentLanguage = language;
        document.documentElement.lang = language;
        textNodes.forEach(({ node, source }) => {
            node.nodeValue = translateValue(source, language);
        });
        translatedAttributes.forEach(({ element, attributeName, source }) => {
            element.setAttribute(attributeName, translateValue(source, language));
        });
        metaDescription.content = translateValue(metaDescriptionSource, language);
    }

    translateStaticContent(currentLanguage);

    /* Farbmodus mit heller Voreinstellung und gespeicherter Auswahl */
    const themeToggle = document.getElementById("theme-toggle");
    const themeToggleLabel = themeToggle.querySelector(".theme-toggle-label");
    const themeToggleIcon = themeToggle.querySelector(".theme-toggle-icon");
    const languageToggle = document.getElementById("language-toggle");
    const languageToggleLabel = languageToggle.querySelector(".language-toggle-label");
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
        const lightModeLabel = currentLanguage === "de" ? "Hellmodus" : "Light mode";
        const darkModeLabel = currentLanguage === "de" ? "Dark Mode" : "Dark mode";
        const enableLightMode = currentLanguage === "de" ? "Hellmodus aktivieren" : "Enable light mode";
        const enableDarkMode = currentLanguage === "de" ? "Dark Mode aktivieren" : "Enable dark mode";
        document.documentElement.dataset.theme = theme;
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggleLabel.textContent = isDark ? lightModeLabel : darkModeLabel;
        themeToggleIcon.textContent = isDark ? "☀" : "☾";
        themeToggle.setAttribute("aria-label", isDark ? enableLightMode : enableDarkMode);
        themeToggle.title = isDark ? enableLightMode : enableDarkMode;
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
        menuToggle.setAttribute("aria-label", currentLanguage === "de" ? "Menü öffnen" : "Open menu");
    }

    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    menuToggle.addEventListener("click", () => {
        const isOpen = headerInner.classList.toggle("menu-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen
            ? (currentLanguage === "de" ? "Menü schließen" : "Close menu")
            : (currentLanguage === "de" ? "Menü öffnen" : "Open menu"));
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

        document.title = `${translateValue(activePage.dataset.pageTitle, currentLanguage)} · Am Alten Güterbahnhof`;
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

    function updateNextEventSummary() {
        if (upcomingEvents.length) {
            const nextEvent = upcomingEvents[0];
            const dayDifference = Math.round((asLocalDate(nextEvent.date) - today) / 86400000);
            nextEventWhen.textContent = dayDifference === 0
                ? (currentLanguage === "de" ? "Heute" : "Today")
                : dayDifference === 1
                    ? (currentLanguage === "de" ? "Morgen" : "Tomorrow")
                    : currentLanguage === "de"
                        ? `In ${dayDifference} Tagen`
                        : `In ${dayDifference} days`;

            const title = nextEvent.card.querySelector("h3")?.textContent.trim();
            const details = (
                nextEvent.card.querySelector(".event-copy p")
                || nextEvent.card.querySelector("p")
            )?.textContent.trim();
            nextEventDetail.textContent = [title, details].filter(Boolean).join(" · ");
        } else {
            nextEventWhen.textContent = currentLanguage === "de" ? "Termine" : "Events";
            nextEventDetail.textContent = currentLanguage === "de"
                ? "Zurzeit ist kein Termin eingetragen."
                : "No event is currently listed.";
        }
    }

    function updateQuickLinkCounts() {
        housingCount.textContent = `${document.querySelectorAll("#wohnen .simple-card").length} ${currentLanguage === "de" ? "Themen" : "topics"}`;
        groupCount.textContent = `${whatsappGroupCount} ${currentLanguage === "de" ? "Gruppen" : "groups"}`;
    }

    function renderWeekDays() {
        weekDays.replaceChildren();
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
                ? (currentLanguage === "de" ? "Heute" : "Today")
                : new Intl.DateTimeFormat(currentLanguage === "de" ? "de-DE" : "en-GB", { weekday: "short" })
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
                    eventLink.textContent = title ? title.textContent.trim() : (
                        currentLanguage === "de" ? "Termin ansehen" : "View event"
                    );
                    day.append(eventLink);
                });
            } else {
                const note = document.createElement("span");
                note.className = "week-day-note";
                note.textContent = currentLanguage === "de" ? "frei" : "free";
                day.append(note);
            }

            weekDays.append(day);
        }

        weekSummary.textContent = weekEventCount
            ? ""
            : currentLanguage === "de"
                ? "In den nächsten sieben Tagen ist kein Termin eingetragen."
                : "No events are listed for the next seven days.";
    }

    updateNextEventSummary();
    updateQuickLinkCounts();
    renderWeekDays();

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
            ? currentLanguage === "de"
                ? `${visibleCount} ${visibleCount === 1 ? "Termin" : "Termine"} gefunden.`
                : `${visibleCount} ${visibleCount === 1 ? "event" : "events"} found.`
            : currentLanguage === "de"
                ? "Für diese Themen sind derzeit keine Termine eingetragen."
                : "There are currently no events listed for these topics.";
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

    function renderSearchResults(query) {
        const normalizedQuery = query.toLocaleLowerCase(currentLanguage === "de" ? "de" : "en");
        searchResults.replaceChildren();

        const matches = pages
            .filter((page) => !["suche", "recht"].includes(page.id))
            .flatMap((page) => {
                const matchingCards = Array.from(
                    page.querySelectorAll(".feature-card, .simple-card, .event-card, .notice-card, .group-card")
                ).filter((card) =>
                    card.textContent.toLocaleLowerCase(currentLanguage === "de" ? "de" : "en").includes(normalizedQuery)
                );

                return matchingCards.map((card) => ({
                    page,
                    title: card.querySelector("h2, h3, strong")?.textContent.trim()
                        || card.textContent.trim().slice(0, 80),
                    excerpt: card.textContent.trim().replace(/\s+/g, " ").slice(0, 150)
                }));
            });

        searchSummary.textContent = currentLanguage === "de"
            ? matches.length
                ? `${matches.length} ${matches.length === 1 ? "Ergebnis" : "Ergebnisse"} für „${query}“`
                : `Keine Ergebnisse für „${query}“ gefunden.`
            : matches.length
                ? `${matches.length} ${matches.length === 1 ? "result" : "results"} for “${query}”`
                : `No results found for “${query}”.`;

        matches.forEach(({ page, title, excerpt }) => {
            const result = document.createElement("a");
            const resultTitle = document.createElement("strong");
            const resultExcerpt = document.createElement("span");

            result.className = "search-result";
            result.href = `#${page.id}`;
            resultTitle.textContent = title;
            resultExcerpt.textContent = `${translateValue(page.dataset.pageTitle, currentLanguage)} · ${excerpt}`;
            result.append(resultTitle, resultExcerpt);
            searchResults.append(result);
        });
    }

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const query = searchInput.value.trim();
        if (!query) {
            searchSummary.textContent = currentLanguage === "de"
                ? "Bitte gib einen Suchbegriff ein."
                : "Please enter a search term.";
            searchResults.replaceChildren();
            window.location.hash = "suche";
            searchInput.focus();
            return;
        }

        renderSearchResults(query);
        window.location.hash = "suche";
    });

    function updateLanguageToggle() {
        const targetLanguage = currentLanguage === "de" ? "en" : "de";
        const label = currentLanguage === "de" ? "EN" : "DE";
        const accessibleName = currentLanguage === "de"
            ? "Switch language to English"
            : "Sprache auf Deutsch umstellen";
        languageToggleLabel.textContent = label;
        languageToggle.setAttribute("aria-label", accessibleName);
        languageToggle.title = accessibleName;
        languageToggle.dataset.language = targetLanguage;
    }

    languageToggle.addEventListener("click", () => {
        const nextLanguage = currentLanguage === "de" ? "en" : "de";
        translateStaticContent(nextLanguage);
        updateLanguageToggle();
        applyTheme(document.documentElement.dataset.theme);
        closeMobileMenu();

        const activePage = pages.find((page) => page.classList.contains("is-active")) || pages[0];
        document.title = `${translateValue(activePage.dataset.pageTitle, currentLanguage)} · Am Alten Güterbahnhof`;
        updateNextEventSummary();
        updateQuickLinkCounts();
        renderWeekDays();
        updateEventFilters();

        if (searchInput.value.trim()) {
            renderSearchResults(searchInput.value.trim());
        } else {
            searchSummary.textContent = currentLanguage === "de"
                ? "Gib einen Suchbegriff ein, um das Portal zu durchsuchen."
                : "Enter a search term to search the portal.";
        }

        try {
            window.localStorage.setItem(languageStorageKey, nextLanguage);
        } catch (error) {
            console.error("Die Sprachauswahl konnte nicht gespeichert werden.", error);
        }
    });

    updateLanguageToggle();

})();
