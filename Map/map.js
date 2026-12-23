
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
                "../Dossier/0-the-horned-man.html"

        },

        "rituel": {

            title: "Where Roads Meet",

            completed: true,

            location: "Burlington, Vermont",

            description:
                "",

            link:
                "../Dossier/0-where-roads-meet.html"

        },

        "welcome-home": {

            title: "Welcome Home",

            completed: true,

            location: "Hollow Graves, Vermont",

            description:
                "",

            link:
                "../Dossier/1-welcome-home.html"
                
        },

        "buffalo": {

            title: "???",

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
                "../Dossier/X-riders-on-the-storm.html"

        },


        "logan-mercer": {

            title: "The Last Lap",

            completed: false,

            location: "North Wilkesboro, Caroline du Nord",

            description:
                "",

            link:
                "../Dossier/X-the-last-lap.html"

        },


        "bayou": {

            title: "Dead Men Don't Drown",

            completed: true,

            location: "Nouvelle-Orléans, Louisiane",

            description:
                "",

            link:
                "../Dossier/X-dead-men-dont-drown.html"

        },

        "train": {

            title: "The Passengers",

            completed: false,

            location: "Denver, Colorado",

            description:
            "",

            link:
                "../Dossier/X-the-passenger.html"
                
        },
        
        "mercy": {

            title: "Saint Mercy's",

            completed: false,

            location: "Limington, Maine",

            description:
            "",

            link:
                "../Dossier/X-saint-mercy.html"
                
        },


        "dragon": {

            title: "Last Exit to Chicago",

            completed: false,

            location: "Chicago, Illinois",

            description:
                "",

            link:
                "../Dossier/X-the-last-exit-to-chicago.html"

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
        const completed = caseData && caseData.completed === true;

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


            title.textContent =
                selectedCase.title;

            location.textContent =
                selectedCase.location;

            description.textContent =
                selectedCase.description;

            link.href =
                selectedCase.link;


            const mapRect =
                map.getBoundingClientRect();

            const markerRect =
                marker.getBoundingClientRect();


            let x =
                markerRect.left -
                mapRect.left +
                25;

            let y =
                markerRect.top -
                mapRect.top;


            if (x + 320 > mapRect.width) {

                x =
                    markerRect.left -
                    mapRect.left -
                    340;

            }


            if (y + 200 > mapRect.height) {

                y =
                    mapRect.height -
                    220;

            }


            info.style.left =
                x + "px";

            info.style.top =
                y + "px";


            info.classList.add("active");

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