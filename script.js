function validateCity() {
    const cityInput = document.getElementById("city").value;
    const warning = document.getElementById("city-warning");

    const polishPattern = /^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŹźŻż\s\-]+$/;

    if (!polishPattern.test(cityInput)) {
        warning.textContent = "Будь ласка, введіть місто польською мовою (ą, ć, ę, ł, ń, ó, ś, ź, ż)";
        return false;
    }

    warning.textContent = "";
    return true;
}