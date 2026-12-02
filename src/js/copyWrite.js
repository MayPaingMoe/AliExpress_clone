fetch("./components/copyWrite.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("copyWrite").innerHTML = data;
    });