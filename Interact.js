function darkMode() {
    const myBackground = document.getElementsByTagName("body"); // Hiermee wordt de body van de website geselecteerd
    myBackground[0].classList.toggle("darkMode"); // Hiermee wordt de class darkMode aan de body toegevoegd of verwijderd

    const darkModeButton = document.querySelector(".darkModeButton button"); // Hiermee wordt de darkModeButton geselecteerd
        if (myBackground[0].classList.contains("darkMode")) { // Als de body de class darkMode bevat, wordt de tekst van de button veranderd naar "Light Mode"
            darkModeButton.textContent = "Light Mode";
            console.log("Dark Mode is geactiveerd!"); // Hiermee wordt er in de console log aangegeven dat de dark mode is geactiveerd
        } else { // Anders wordt de tekst van de button veranderd naar "Dark Mode"
            darkModeButton.textContent = "Dark Mode";
            console.log("Dark Mode is gedeactiveerd!"); // Hiermee wordt er in de console log aangegeven dat de dark mode is gedeactiveerd
        }
}

let CloseHamburgerMenuButton = document.querySelector(".CloseHamburgerMenuButton"); // Hiermee wordt de CloseHamburgerMenuButton geselecteerd
let ShowHamburgerMenuButton = document.querySelector(".ShowHamburgerMenuButton"); // Hiermee wordt de ShowHamburgerMenuButton geselecteerd
let HamburgerMenuPopup = document.querySelector(".HamburgerMenuPopup"); // Hiermee wordt de HamburgerMenuPopup geselecteerd

function showHamburgerMenu() { // Hiermee wordt de HamburgerMenuPopup weergegeven
    HamburgerMenuPopup.style.display = "block"; // Hiermee wordt de HamburgerMenuPopup weergegeven
    ShowHamburgerMenuButton.style.display = "none"; // Hiermee wordt de ShowHamburgerMenuButton verborgen
    console.log("Hamburger Menu is geopend!"); // Hiermee wordt er in de console log aangegeven dat het hamburger menu is geopend
}

function closeHamburgerMenu() { // Hiermee wordt de HamburgerMenuPopup verborgen
    HamburgerMenuPopup.style.display = "none"; // Hiermee wordt de HamburgerMenuPopup verborgen
    ShowHamburgerMenuButton.style.display = "block"; // Hiermee wordt de ShowHamburgerMenuButton weergegeven
    console.log("Hamburger Menu is gesloten!"); // Hiermee wordt er in de console log aangegeven dat het hamburger menu is gesloten
}

function cookiesButton() { // cookiesButton is de naam van de functie
    if (confirm("Accepteer Cookies?")) { // Als je "ok" klikt dan...
        console.log("Cookies geaccepteerd!") // Geeft hij "Cookies geaccepteerd!" aan in de consolelog
    }   else { // Anders...
        console.log("Cookies geweigerd!") // Geeft hij "Cookies geweigerd!" aan in de consolelog
    }
}
