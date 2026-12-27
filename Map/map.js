
    /* ==========================================
       CASE DATABASE
    ========================================== */
    document.addEventListener("DOMContentLoaded", function () {

        const map = document.getElementById("map");
        const info = document.getElementById("caseInfo");
    
        const title = document.getElementById("caseTitle");
        const location = document.getElementById("caseLocation");
        const description = document.getElementById("caseDescription");
        const link = document.getElementById("caseLink");
    
    if (!map) {
            console.error("Erreur : #map introuvable.");
            return;
        }
    
        if (!info) {
            console.error("Erreur : #caseInfo introuvable.");
            return;
        }


    const cases = {

        "the-horned-man": {

            title: "The Horned Man",

            completed: true,

            location: "Black Creek, Maryland",

            description:
                "",

            link:
                "../Dossier/E00-the-horned-man.html"

        },

        "rituel": {

            title: "Where Roads Meet",

            completed: true,

            location: "Burlington, Vermont",

            description:
                "",

            link:
                "../Dossier/P00-where-roads-meet.html"

        },

        "welcome-home": {

            // Plusieurs dossiers peuvent partager ce même point sur la carte.
            // Chaque dossier conserve son titre, son lieu et son bouton « Lire le dossier ».
            articles: [
                {
                    title: "Welcome Home",
                    completed: true,
                    location: "Hollow Graves, Vermont",
                    description: "",
                    link: "../Dossier/P01-welcome-home.html"
                },
                {
                    title: "Wolfbane",
                    completed: false,
                    location: "Hollow Graves, Vermont",
                    description: "",
                    link: "../Dossier/P02-wolfbane.html"
                }
            ]
                
        },

        "buffalo": {

            title: "The Devil You Remember",

            completed: false,

            location: "Buffalo, New York",

            description:
            "",

            link:
            ""

        },
        
        "ghost-rider": {

            title: "Riders on the Storm",

            completed: false,

            location: "Tombstone, Arizona",

            description:
                "",

            link:
                "../Dossier/EXX-riders-on-the-storm.html"

        },


        "logan-mercer": {

            title: "The Last Lap",

            completed: false,

            location: "North Wilkesboro, Caroline du Nord",

            description:
                "",

            link:
                "../Dossier/EXX-the-last-lap.html"

        },


        "bayou": {

            title: "Dead Men Don't Drown",

            completed: true,

            location: "Nouvelle-Orléans, Louisiane",

            description:
                "",

            link:
                "../Dossier/E01-dead-men-dont-drown.html"

        },

        "train": {

            title: "The Passengers",

            completed: false,

            location: "Denver, Colorado",

            description:
            "",

            link:
                "../Dossier/EXX-the-passenger.html"
                
        },
        
        "mercy": {

            title: "Saint Mercy's",

            completed: false,

            location: "Limington, Maine",

            description:
            "",

            link:
                "../Dossier/EXX-saint-mercy.html"
                
        },


        "dragon": {

            title: "Last Exit to Chicago",

            completed: false,

            location: "Chicago, Illinois",

            description:
                "",

            link:
                "../Dossier/EXX-the-last-exit-to-chicago.html"

        }

    };


    const markers =
        document.querySelectorAll(".case-marker");

    /*
     * COULEUR DES MARQUEURS
     * Dans la fiche "cases" ci-dessus, passez completed à true
     * pour afficher la session en vert, ou false pour la laisser en rouge.
     */
    const markerStyle = document.createElement("style");
    markerStyle.textContent = `
        .case-marker.completed::after {
            border-color: #244B36;
        }
        .case-marker.completed:hover {
            box-shadow:
                0 0 0 2px #d7c59b,
                0 0 25px rgba(36,75,54,0.9);
        }
    `;
    document.head.appendChild(markerStyle);
    
    markers.forEach(marker => {
        const caseData = cases[marker.dataset.case];
        const markerArticles = caseData && Array.isArray(caseData.articles)
            ? caseData.articles
            : (caseData ? [caseData] : []);
        // Un point multi-dossiers passe au vert uniquement si tous ses dossiers sont terminés.
        const completed = markerArticles.length > 0 && markerArticles.every(article => article.completed === true);

        if (completed) {
            marker.classList.add("completed");
            marker.style.backgroundColor = "#244B36";
            marker.style.boxShadow =
                "0 0 0 2px rgba(36,75,54,0.8), 0 0 15px rgba(36,75,54,0.6)";
        }
        
        marker.addEventListener("click", function (event) {

            event.stopPropagation();

            const caseID =
                this.dataset.case;

            const selectedCase =
                cases[caseID];


            if (!selectedCase) {

                console.error(
                    "Aucune affaire trouvée pour :",
                    caseID
                );

                return;

            }


            const articles = Array.isArray(selectedCase.articles)
                ? selectedCase.articles
                : [selectedCase];

            // Garder le formalisme historique : titre, lieu, description et bouton pour chaque dossier.
            if (articles.length > 1) {
                info.replaceChildren();
                articles.forEach((article, index) => {
                    if (index > 0) {
                        const separator = document.createElement("hr");
                        separator.style.cssText = "border:0;border-top:1px solid #514735;margin:16px 0;";
                        info.appendChild(separator);
                    }

                    const articleTitle = document.createElement("h2");
                    articleTitle.textContent = article.title || "Dossier sans titre";
                    info.appendChild(articleTitle);

                    const articleLocation = document.createElement("div");
                    articleLocation.className = "location";
                    articleLocation.textContent = article.location || "Lieu non précisé";
                    info.appendChild(articleLocation);

                    if (article.description) {
                        const articleDescription = document.createElement("p");
                        articleDescription.textContent = article.description;
                        info.appendChild(articleDescription);
                    }

                    const articleLink = document.createElement("a");
                    articleLink.textContent = "LIRE LE DOSSIER";
                    articleLink.href = article.link || "#";
                    articleLink.target = "_self";
                    if (!article.link) {
                        articleLink.style.opacity = "0.45";
                        articleLink.setAttribute("aria-disabled", "true");
                        articleLink.addEventListener("click", event => event.preventDefault());
                    }
                    info.appendChild(articleLink);
                });
            } else {
                const article = articles[0];
                // Pour les lieux à dossier unique, on conserve exactement la fiche existante.
                info.replaceChildren();
                const articleTitle = document.createElement("h2");
                articleTitle.id = "caseTitle";
                articleTitle.textContent = article.title || "Dossier sans titre";
                info.appendChild(articleTitle);

                const articleLocation = document.createElement("div");
                articleLocation.className = "location";
                articleLocation.id = "caseLocation";
                articleLocation.textContent = article.location || "Lieu non précisé";
                info.appendChild(articleLocation);

                const articleDescription = document.createElement("p");
                articleDescription.id = "caseDescription";
                articleDescription.textContent = article.description || "";
                info.appendChild(articleDescription);

                const articleLink = document.createElement("a");
                articleLink.id = "caseLink";
                articleLink.textContent = "LIRE LE DOSSIER";
                articleLink.href = article.link || "#";
                articleLink.target = "_self";
                if (!article.link) {
                    articleLink.style.opacity = "0.45";
                    articleLink.setAttribute("aria-disabled", "true");
                    articleLink.addEventListener("click", event => event.preventDefault());
                }
                info.appendChild(articleLink);
            }

            info.classList.add("active");

            const mapRect = map.getBoundingClientRect();
            const markerRect = marker.getBoundingClientRect();
            const popupWidth = info.offsetWidth;
            const popupHeight = info.offsetHeight;

            let x = markerRect.left - mapRect.left + 25;
            let y = markerRect.top - mapRect.top;

            if (x + popupWidth > mapRect.width) {
                x = markerRect.left - mapRect.left - popupWidth - 10;
            }
            x = Math.max(0, Math.min(x, mapRect.width - popupWidth));

            if (y + popupHeight > mapRect.height) {
                y = mapRect.height - popupHeight - 10;
            }
            y = Math.max(0, y);

            info.style.left = x + "px";
            info.style.top = y + "px";

        });

    });


    /*
     * Fermer la fiche en cliquant
     * ailleurs sur la carte
     */

    map.addEventListener("click", function () {

        info.classList.remove("active");

    });


    /*
     * Empêcher la fermeture lorsque
     * l'utilisateur clique dans la fiche
     */

    info.addEventListener("click", function (event) {

        event.stopPropagation();

    });


    console.log(
        "The Roadside Files — Map.js chargé correctement."
    );

});