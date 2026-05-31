const produtos = [
    {
        tag: "Novo Lançamento",
        nome: "Apple Watch Series 10",
        descricao: "O smartwatch mais avançado do mercado. Monitoramento completo de saúde, GPS integrado, tela AMOLED de alta resolução e bateria de longa duração.",
        imagem: "./imgs/apple-watch.png"
    },
    {
        tag: "Som Premium",
        nome: "Air Pods Max",
        descricao: "Experimente o som em sua forma mais pura. Cancelamento de ruído adaptativo, qualidade de áudio excepcional e design ergonômico.",
        imagem: "./imgs/air-pods.png"
    },
    {
        tag: "Alta Performance",
        nome: "Vision Pro",
        descricao: "Realidade aumentada imersiva com o Apple Vision Pro: inovação ao alcance dos olhos.",
        imagem: "./imgs/vision-pro.png"
    }
]

const list = document.querySelector('.list')
const dotsContainer = document.querySelector('.dots')
const numberIndicator = document.querySelector('.numbers')

produtos.forEach((produto, index) => {

    const item = document.createElement('div')

    item.className = index === 0 ? 'item active' : 'item'

    item.innerHTML = `
        <div class="product-img">
            <img src="${produto.imagem}" alt="${produto.nome}">
        </div>

        <div class="content">
            <p class="product-tag">${produto.tag}</p>

            <p class="product-name">
                ${produto.nome}
            </p>

            <p class="description">
                ${produto.descricao}
            </p>

            <button class="btn">
                Saiba Mais
            </button>
        </div>
    `

    list.appendChild(item)

    const dot = document.createElement('div')
    dot.className = index === 0 ? 'dot active' : 'dot'

    dotsContainer.appendChild(dot)
})

const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')

let items = document.querySelectorAll('.item')
let dots = document.querySelectorAll('.dot')

let active = 0
const total = items.length

let timer

function update(direction) {

    document.querySelector('.item.active')
        .classList.remove('active')

    document.querySelector('.dot.active')
        .classList.remove('active')

    if (direction > 0) {

        active++

        if (active === total) {
            active = 0
        }

    } else if (direction < 0) {

        active--

        if (active < 0) {
            active = total - 1
        }
    }

    items[active].classList.add('active')
    dots[active].classList.add('active')

    numberIndicator.textContent =
        String(active + 1).padStart(2, '0')
}

function resetTimer() {

    clearInterval(timer)

    timer = setInterval(() => {
        update(1)
    }, 5000)
}

dots.forEach((dot, index) => {

    dot.addEventListener('click', () => {

        document.querySelector('.item.active')
            .classList.remove('active')

        document.querySelector('.dot.active')
            .classList.remove('active')

        active = index

        items[active].classList.add('active')
        dots[active].classList.add('active')

        numberIndicator.textContent =
            String(active + 1).padStart(2, '0')

        resetTimer()
    })
})

document.addEventListener('keydown', (e) => {

    if (e.key === 'ArrowLeft') {
        update(-1)
        resetTimer()
    }

    if (e.key === 'ArrowRight') {
        update(1)
        resetTimer()
    }
})

prevButton.addEventListener('click', () => {
    update(-1)
    resetTimer()
})

nextButton.addEventListener('click', () => {
    update(1)
    resetTimer()
})

resetTimer()