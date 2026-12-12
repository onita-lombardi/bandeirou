const iconResult = document.getElementById('icon-result')
const imgIconResult = document.getElementById('img-icon-result')
const titleSecondary = document.getElementById('title-secondary')
const imgMessage = document.getElementById('img-message')
const message = document.getElementById('message')

let score = sessionStorage.getItem('scoreFinal')
let num_levels = sessionStorage.getItem('totalLevels')

const result_0_4 = {
    cssIconResult: 'icon-result-0-4',
    imgIconResult: '../assets/images/icon-mortarboard.svg',
    altImgIconResult: 'Ícone capelo',
    cssContainerMessage: 'message-0-4',
    imgMessage: '../assets/images/icon-book.svg',
    altImgMessage: 'Ícone de livro',
    message: 'Não desanime! Continue praticando!'
}

const result_5_6 = {
    cssIconResult: 'icon-result-5-6',
    imgIconResult: '../assets/images/icon-book.svg',
    altImgIconResult: 'Ícone like',
    cssContainerMessage: 'message-5-6',
    imgMessage: '../assets/images/icon-progress.svg',
    altImgMessage: 'Ícone de progresso',
    message: 'Bom trabalho! Continue praticando!'
}


const exibirResultado = (result) => {
    iconResult.classList.add(result.cssIconResult)
    imgIconResult.src = result.imgIconResult
    imgIconResult.alt = result.altImgIconResult
    titleSecondary.innerText = `Você acertou ${score} de ${num_levels}`
    imgMessage.src = result.imgMessage
    imgMessage.alt = result.altImgMessage
    message.innerText = result.message
}

if(score < 5){
    exibirResultado(result_0_4)
}else{
    exibirResultado(result_5_6)
}

