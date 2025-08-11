function jogar(jogadauser) {
    const opcoes = ['pedra', 'papel', 'tesoura']
    const jogadac = opcoes[Math.floor(Math.random() * 3)];

    let res = document.getElementById('res');
    let resultado = ''
    if (jogadauser === jogadac) {
        resultado = 'Empate!'
    } else if (
        (jogadauser === 'pedra' && jogadac === 'tesoura') || (jogadauser === 'papel' && jogadac === 'pedra') || (jogadauser === 'tesoura' && jogadac === 'papel')
    ) {
        resultado = 'Você venceu!'
    } else {
        resultado = 'Você perdeu!'
    }
    res.innerHTML = `Sua jogada é <strong>${jogadauser}</strong><br> A jogada do PC é <strong>${jogadac}</strong>.<br><strong>${resultado}</strong>`
}   