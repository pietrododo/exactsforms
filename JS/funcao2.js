function pegarValor() {
    let vNumA = Number(document.getElementById('A').value);
    let vNumB = Number(document.getElementById('B').value);
    let vNumC = Number(document.getElementById('C').value);
    if (vNumA === 0) {
        document.getElementById('resultado').textContent = "Não é função do 2º grau (a = 0)";
        document.getElementById('resultado1').textContent = "";
        document.getElementById('resultado2').textContent = "";
        document.getElementById('resultado3').textContent = "";
        return;
    }
    let vA = vNumA > 0 ? 'Concavidade para cima' : 'Concavidade para baixo';
    let vDelta = (vNumB ** 2) - 4 * vNumA * vNumC;
    let Xv = (-vNumB) / (2 * vNumA);
    let Xy = (-vDelta) / (4 * vNumA);
    document.getElementById('resultado').textContent = "A = " + vA;
    document.getElementById('resultado1').textContent = "Δ = " + vDelta.toFixed(2);
    if (vDelta < 0) {
        document.getElementById('resultado2').textContent = "Sem raízes reais (Δ < 0)";
    } else {
        let vX1 = (-vNumB + (vDelta ** 0.5)) / (2 * vNumA);
        let vX2 = (-vNumB - (vDelta ** 0.5)) / (2 * vNumA);
        document.getElementById('resultado2').innerHTML = "x<sub>1</sub> = " + vX1.toFixed(2) + "ㅤ|ㅤ" + "x<sub>2</sub> = " + vX2.toFixed(2);
    }
    document.getElementById('resultado3').innerHTML = "x<sub>v</sub> = " + Xv.toFixed(2) + "ㅤ|ㅤ" + "y<sub>v</sub> = " + Xy.toFixed(2);
}

function pegarValor1() {
    let vNum1 = document.getElementById('X').value;
    let vNum2 = document.getElementById('A1').value;
    let vNum3 = document.getElementById('B1').value;
    let vNum4 = document.getElementById('C1').value;
    let conta = (Number(vNum2) * (Number(vNum1) ** 2)) + (Number(vNum3) * Number(vNum1)) + Number(vNum4);
    let resultado5 = document.getElementById('resultado4');
    resultado5.innerHTML = "V<sub>n</sub> = " + conta.toFixed(2);
}
