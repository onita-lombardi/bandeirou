const currentLevel = document.getElementById('current-level')
const totalLevels = document.getElementById('total-levels')
const currentScore = document.getElementById('current-score')
const gameProgress = document.getElementById('game-progress')
const imgFlag = document.getElementById('img-flag')

const inputCountries = document.querySelectorAll('input[name="countrie"]')
const labelCountries = document.querySelectorAll('label[class="option hover-option"]')
const spanCountries = document.querySelectorAll('span[class="countrie-option"]')

const option1 = document.getElementById('option-1')
const option2 = document.getElementById('option-2')
const option3 = document.getElementById('option-3')
const option4 = document.getElementById('option-4')

const containerResultLevel = document.getElementById('container-result-level')
const resultLevel = document.getElementById('result-level')
const btnNextLevel = document.getElementById('next-level')

const countries = JSON.parse(sessionStorage.getItem('countries'));
const levels = []
let indexLevel = 0
let score = 0

// Função para sortear um número inteiro entre o mínimo (incluso) e o máximo(não incluso)
const sortearNumero = (min, max) => {
    min = Math.ceil(min)
    max = Math.floor(max)
    return Math.floor(Math.random() * (max - min) + min)
}

const formarNivel = () => {
    const level = []
    const idsSorteados = []
    const paisesSorteados = []

    let numeroSorteado = sortearNumero(0, countries.length)
    let paisAPI = countries[numeroSorteado]
    let idSorteado = sortearNumero(1, 5)
    let paisResposta = {
        id: idSorteado,
        nome: paisAPI.translations.pt,
        imagem: paisAPI.flags.svg,
        capital: paisAPI.capital,
        resposta: true
    }

    level.push(paisResposta)
    idsSorteados.push(idSorteado)
    paisesSorteados.push(numeroSorteado)

    while (level.length !== 4) {
        numeroSorteado = sortearNumero(0, countries.length)
        paisAPI = countries[numeroSorteado]
        if (!paisesSorteados.includes(paisAPI)) {
            do {
                idSorteado = sortearNumero(1, 5)
            } while (idsSorteados.includes(idSorteado));
            paisResposta = {
                id: idSorteado,
                nome: paisAPI.translations.pt,
                imagem: null,
                capital: null,
                resposta: false
            }
            level.push(paisResposta)
            idsSorteados.push(idSorteado)
            paisesSorteados.push(numeroSorteado)
        }
    }
    return level
}

const criarPartida = () => {

    let levelsSortedados = []
    let level
    do {
        level = formarNivel()
        if (!levelsSortedados.includes(level[0].nome)) {
            levels.push(level)
            levelsSortedados.push(level[0].nome)
        }

    } while (levels.length < 10)

}

const iniciarPrimeiroNivel = () => {
    criarPartida()
    preencherNivel(indexLevel)
}

const preencherNivel = (numArray) => {
    totalLevels.innerText = `/ ${levels.length}`
    currentLevel.innerText = (numArray + 1)
    currentScore.innerText = `Pontuação: ${score}`
    gameProgress.value = 1
    gameProgress.max = 10

    let level = levels[numArray]

    imgFlag.src = level[0].imagem
    imgFlag.alt = `Bandeira do país que a capital se chama ${level[0].capital}`
    imgFlag.title = `Bandeira do país que a capital se chama ${level[0].capital}`

    inputCountries.forEach((input, index) => {

        let countrie = level.find((countrie) => {
            return countrie.id - 1 === index
        })

        if (countrie) {
            spanCountries[index].innerText = countrie.nome
            input.value = countrie.nome
        }
    })
}

const verificarResposta = (input) => {

    let level = levels[indexLevel]

    let countrie = level.find((countrie) => {
        if (countrie.nome === input.value) {
            return countrie
        }
    })

    return countrie.resposta
}

const buscarLabel = (input) => {

    let labels = labelCountries
    let labelResposta

    labels.forEach((label) => {
        if (label.htmlFor == input.id) {
            labelResposta = label
            return labelResposta
        }
    })
    return labelResposta
}

const buscarRespostaCorreta = () => {
    let level = levels[indexLevel]
    let countrie = level.find((countrie) => {
        if (countrie.resposta === true) {
            return countrie
        }
    })

    return countrie
}

const buscarInputCorreto = (countrie) => {
    let inputs = inputCountries
    let inputCorreto
    inputs.forEach((input) => {
        if (input.id === `option-${countrie.id}`) {
            inputCorreto = input
            return inputCorreto
        }
    })
    return inputCorreto
}

const exibirAlternativaCorreta = (label) => {
    let resposta = document.createElement('span')

    label.classList.remove('option-not-chosen')
    label.classList.add('option-correct')
    resposta.className = 'after-option-select'
    resposta.innerHTML = '<img src="../assets/images/icon-correct.svg" alt="Ícone de confere">Correta'
    label.appendChild(resposta)
}

const exibirAlternativaErrada = (label) => {
    let resposta = document.createElement('span')

    label.classList.remove('option-not-chosen')
    label.classList.add('option-incorret')
    resposta.className = 'after-option-select'
    resposta.innerHTML = '<img src="../assets/images/icon-incorrect.svg" alt="Ícone de x">Sua escolha'
    label.appendChild(resposta)
}

const exibirRespostaCerta = (countrie) => {
    resultLevel.className = 'result-level'
    resultLevel.classList.add('result-level-incorrect')
    resultLevel.innerHTML = `
                            <img src="../assets/images/icon-attention.svg" alt="Ícone de informação">
                            Quase lá! A resposta correta é 
                            <span id="result-correct">${countrie}.</span>`
}

const exibirAcerto = () => {
    resultLevel.className = 'result-level'
    resultLevel.classList.add('result-level-correct')
    resultLevel.innerHTML = `
                            <img src="../assets/images/icon-correct.svg" alt="Ícone de informação">
                            Muito bem! Você acertou!`
}

const exibirRespostaNivel = (input) => {

    let resposta = verificarResposta(input)
    let label = buscarLabel(input)
    let countrie = null

    desabilitarInputs()

    if (resposta) {
        exibirAlternativaCorreta(label)
        exibirAcerto()
        score++
    } else {
        exibirAlternativaErrada(label)
        countrie = buscarRespostaCorreta()
        input = buscarInputCorreto(countrie)
        label = buscarLabel(input)
        exibirAlternativaCorreta(label)
        exibirRespostaCerta(countrie.nome)
    }

    containerResultLevel.classList.remove('disable')
}

const desabilitarInputs = () => {
    let labels = labelCountries
    let inputs = inputCountries
    inputs.forEach((input) => {
        input.disabled = true
    })
    labels.forEach((label) => {
        label.classList.remove('hover-option')
        label.classList.add('option-not-chosen')
    })
}

const habilitarInputs = () => {
    let labels = labelCountries
    let inputs = inputCountries
    inputs.forEach((input) => {
        input.disabled = false
        input.checked = false
    })
    labels.forEach((label) => {
        label.className = ''
        label.classList.add('option')
        label.classList.add('hover-option')
        label.querySelector('.after-option-select')?.remove()
    })
    containerResultLevel.classList.add('disable')
}

const nextLevel = () => {
    indexLevel++
    habilitarInputs()
    preencherNivel(indexLevel)

    console.log(indexLevel);
    
    if (indexLevel == (levels.length-1)) {
        btnNextLevel.innerText = 'Finalizar partida'
    }
}

iniciarPrimeiroNivel()

option1.addEventListener('change', (e) => {
    exibirRespostaNivel(option1)
})

option2.addEventListener('change', (e) => {
    exibirRespostaNivel(option2)
})

option3.addEventListener('change', (e) => {
    exibirRespostaNivel(option3)
})

option4.addEventListener('change', (e) => {
    exibirRespostaNivel(option4)
})

btnNextLevel.addEventListener('click', (e) => {
    if (indexLevel < (levels.length - 1)) {
        nextLevel()
        console.log(indexLevel);
    } else {
        sessionStorage.setItem('scoreFinal', score)
        sessionStorage.setItem('totalLevels', levels.length)
        window.location.href = './result.html';
    }
})
