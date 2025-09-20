function alternarIcone(elemento) {
    const icone = elemento.querySelector('i');
    const texto = document.querySelectorAll('.iluminati'); 


    if (icone.classList.contains('bi-brightness-alt-high')) {
        icone.classList.remove('bi-brightness-alt-high');
        icone.classList.add('bi-brightness-alt-high-fill');
        icone.classList.add('icone-ativo');

        
        texto.forEach((el) => {
            el.classList.add('iluminati-ativo');
        });
    } else {
        icone.classList.remove('bi-brightness-alt-high-fill');
        icone.classList.add('bi-brightness-alt-high');
        icone.classList.remove('icone-ativo');

    
        texto.forEach((el) => {
            el.classList.remove('iluminati-ativo');
        });
    }
}
