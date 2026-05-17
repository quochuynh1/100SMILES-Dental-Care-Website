function hamburger() {
    var menu = document.getElementById("menu-links");
    var logo = document.getElementById("ffc-logo");

    if (menu.style.display === "block") {
        // Hide the menu and show the logo
        menu.style.display = "none";
        logo.style.display = "block";
    } else {
        // Show the menu and hide the logo
        menu.style.display = "block";
        logo.style.display = "none";
    }
}
