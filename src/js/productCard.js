fetch("./components/productCard.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("productCard").innerHTML = data;
    });