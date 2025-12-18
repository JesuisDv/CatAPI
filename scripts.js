const dogImage = document.getElementById("dogImage");
const dogButton = document.getElementById("dogButton");

const DOG_API_URL = "https://api.thecatapi.com/v1/images/search";

async function getDogImage() {
    try {
        const response = await fetch(DOG_API_URL);
        const data = await response.json();
        dogImage.src = data[0].url;
    } catch (error) {
        console.error("Error al obtener la imagen", error);
    }
}


getDogImage()

dogButton.addEventListener("click", getDogImage)