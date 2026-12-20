function pegarValor() {
    let vNum1 = Number(document.getElementById('A').value);
    let vNum2 = Number(document.getElementById('B').value);
    let vA;
    if (vNum1 > 0) {
        vA = 'Crescente';
    } else if (vNum1 < 0) {
        vA = 'Decrescente';
    } else {
        vA = 'Constante';
    }
    let resultado1 = document.getElementById('resultado');
    resultado1.textContent = "A = " + vA;
    let resultado2 = document.getElementById('resultado1');
    if (vNum1 === 0) {
        if (vNum2 === 0) {
            resultado2.textContent = "x = infinitas soluções | y = " + vNum2;
        } else {
            resultado2.textContent = "x = não existe | y = " + vNum2;
        }
        return;
    }
    let vX = (-vNum2) / vNum1;
    resultado2.textContent = "x = " + vX.toFixed(2) + " | " + "y = " + vNum2;
}

function pegarValor1() {
    let vNum3 = document.getElementById('X').value;
    let vNum4 = document.getElementById('A2').value;
    let vNum5 = document.getElementById('B2').value;
    let conta = (Number(vNum4) * Number(vNum3)) + Number(vNum5);
    let resultado3 = document.getElementById('resultado2');
    resultado3.innerHTML = "V<sub>n</sub> = " + conta.toFixed(2);
}
