document.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', function() {
        let buttonInnerHTML = this.innerHTML;

        makeSounds(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML); // Adiciona a animação ao clicar no botão
        
        // Altera a cor do botão temporariamente
        let corPadrao = this.style.color;
        this.style.color = "#d84788";
        setTimeout(() => {
            this.style.color = corPadrao;
        }, 500);
    });
});

document.addEventListener('keydown', function(event){
    makeSounds(event.key);
    buttonAnimation(event.key); // Adiciona a animação ao pressionar a tecla
});

function buttonAnimation(currentKey) {
    let activeButton = document.querySelector('.' + currentKey); // Seleciona o botão com a classe correspondente à tecla
    activeButton.classList.add('pressed'); // Adiciona a classe 'pressed'
    setTimeout(() => {
        activeButton.classList.remove('pressed'); // Remove a classe 'pressed' depois 500ms
    }, 500);
    
}

function makeSounds(key) {
    switch (key) {
        case 'w':
            new Audio('sounds/tom-1.mp3').play();
            break;
        case 'a':
            new Audio('sounds/tom-2.mp3').play();
            break;
        case 's':
            new Audio('sounds/tom-3.mp3').play();
            break;
        case 'd':
            new Audio('sounds/tom-4.mp3').play();
            break;
        case 'j':
            new Audio('sounds/snare.mp3').play();
            break;
        case 'k':
            new Audio('sounds/crash.mp3').play();
            break;
        case 'l':
            new Audio('sounds/kick-bass.mp3').play();
            break;
        default:
            console.log(key);
            break;
    }    
}