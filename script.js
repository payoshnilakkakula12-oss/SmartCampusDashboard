
// Function to change the theme

function changeTheme() {

    let page = document.documentElement;

    let button = document.getElementById("themeButton");

    // Check the current theme

    if (page.getAttribute("data-theme") == "light") {

        page.setAttribute("data-theme", "dark");

        button.innerHTML = "Light Mode";

    }

    else {

        page.setAttribute("data-theme", "light");

        button.innerHTML = "Dark Mode";

    }

}
