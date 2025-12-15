
// Função para alternar o menu
function toggleMenu() {
    const menu = document.querySelector('.menu');// Seleciona o elemento div com a classe 'menu'
    menu.classList.toggle('active'); // Adiciona ou remove a classe 'active'
}


// Função para alterar a imagem principal
function mudarImagem(newImageSrc) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = newImageSrc;
    }
}

// Funçaõ para alterar a cor de fundo do círculo grande
function mudarCor(newColor) {
    const extrasDiv = document.getElementById('extras-circle');
    if (extrasDiv) {
        extrasDiv.style.backgroundColor = newColor; // Altera a cor de fundo do círculo
    }
}