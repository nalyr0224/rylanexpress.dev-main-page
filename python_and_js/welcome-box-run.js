// Determins if the welcome box animation should be played or not

if (sessionStorage.getItem("hasVisited")) {
            document.documentElement.classList.add("skip-intro");
        } else {
            sessionStorage.setItem("hasVisited", "true");
        }