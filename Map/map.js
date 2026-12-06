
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

            location: "Black Creek, Maryland",

            description:
                "",

            link:
                "../Dossier/0-the-horned-man.html"

        },

        "rituel": {

            title: "Where Roads Meet",

            location: "Burlington, Vermont",

            description:
                "",

            link:
                "../Dossier/0-where-roads-meet.html"

        },

        "welcome-home": {

            title: "Welcome Home",

            location: "Hollow Graves, Vermont",

            description:
                "",

            link:
                "../Dossier/1-welcome-home.html"
                
        },

        "buffalo": {

            title: "???",

            location: "Buffalo, New York",

            description:
            "",

            link:
                "../Dossier/2-buffalo.html"

        },

        "ghost-rider": {

            title: "Riders on the Storm",

            location: "Tombstone, Arizona",

            description:
                "",

            link:
                "../Dossier/X-riders-on-the-storm.html"

        },


        "logan-mercer": {

            title: "The Last Lap",

            location: "North Wilkesboro, Caroline du Nord",

            description:
                "",

            link:
                "../Dossier/X-the-last-lap.html"

        },


        "bayou": {

            title: "Dead Men Don't Drown",

            location: "Nouvelle-Orléans, Louisiane",

            description:
                "",

            link:
                "../Dossier/X-dead-men-dont-drown.html"

        },

        "train": {

            title: "The Passengers",

            location: "Denver, Colorado",

            description:
            "",

            link:
                "../Dossier/X-the-passengers.html"

        },

        "mercy": {

            title: "Saint Mercy's",

            location: "Limington, Maine",

            description:
            "",

            link:
                "../Dossier/X-saint-mercy's.html"
                
        },


        "dragon": {

            title: "Last Exit to Chicago",

            location: "Chicago, Illinois",

            description:
                "",

            link:
                "../Dossier/X-the-last-exit-to-chicago.html"

        }

    };


    const markers =
        document.querySelectorAll(".case-marker");


    markers.forEach(marker => {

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