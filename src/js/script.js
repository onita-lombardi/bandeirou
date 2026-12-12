const btnStartGame = document.getElementById('start-game')

const buscarDados = async () => {
    const res = await fetch('https://countries.dev/countries?fields=name,translations,flags,capital')
    const data = await res.json()
    return data
}

const iniciarGame = async () => {
    try {
        const countries = await buscarDados();
        sessionStorage.setItem('countries', JSON.stringify(countries));
        irPaginaNivel()
    } catch {
        irPaginaErro()
    }
}

const irPaginaNivel = () => {
    window.location.href = 'src/pages/level.html';
}

const irPaginaErro = () => {
    window.location.href = 'src/pages/error.html';
}

btnStartGame.addEventListener('click', (e) => {
    iniciarGame()
})

