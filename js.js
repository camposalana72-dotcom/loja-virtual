const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next') // corrigido nome
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')
const numbersIndicator = document.querySelector('.numbers')

let active = 0;
const total = items.length;
let Timer;

// Inicializa o primeiro item como ativo
items[active].classList.add('active');
dots[active].classList.add('active');
if (numbersIndicator) {
    numbersIndicator.textContent = String(active + 1).padStart(2, '0');
}

function update(direction) {
    // Remove classes ativas
    document.querySelector('.item.active')?.classList.remove('active');
    document.querySelector('.dot.active')?.classList.remove('active');

    if (direction > 0) {
        active = (active + 1) % total;
    } else if (direction < 0) {
        active = (active - 1 + total) % total;
    }

    items[active].classList.add('active');
    dots[active].classList.add('active');

    if (numbersIndicator) {
        numbersIndicator.textContent = String(active + 1).padStart(2, '0');
    }
}

// Reinicia o temporizador
clearInterval(Timer);
Timer = setInterval(() => {
    update(1);
}, 5000);

// Event listeners corrigidos
prevButton.addEventListener('click', () => {
    update(-1);
});

nextButton.addEventListener('click', () => {
    update(1);
});