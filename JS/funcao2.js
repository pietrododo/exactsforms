function pegarValor() {
    let vNumA = document.getElementById('A').value;
    let vNumB = document.getElementById('B').value;
    let vNumC = document.getElementById('C').value;
    let vA;
    if (vNumA >= 0){
        vA = 'Crescente';
    }else{
        vA = 'Decrescente';
    }
    vDelta = (Number(vNumB) ** 2) - 4 * vNumA * vNumC;
    vX1 = - ((Number(vNumB)) + (Number(vDelta) ** 0.5)) / 2 * Number(vNumA);
    vX2 = - ((Number(vNumB)) - (Number(vDelta) ** 0.5)) / 2 * Number(vNumA);
    Xv = (- Number(vNumB)) / 2 * Number(vNumA);
    Xy = (- Number(vDelta)) / 4 * Number(vNumA);
    let resultado = document.getElementById('resultado').textContent = "A = " + vA;
    let resultado1 = document.getElementById('resultado1').textContent = "Δ = " + vDelta.toFixed(2);
    let resultado2 = document.getElementById('resultado2').innerHTML = "x<sub>1</sub> = " + vX1.toFixed(2) + "ㅤ|ㅤ" + "x<sub>2</sub> = " + vX2.toFixed(2);
    let resultado3 = document.getElementById('resultado3').innerHTML = "x<sub>v</sub> = " + Xv.toFixed(2) + "ㅤ|ㅤ" + "y<sub>v</sub> = " + Xy.toFixed(2);
}

function pegarValor1() {
    let vNum1 = document.getElementById('X').value;
    let vNum2 = document.getElementById('A1').value;
    let vNum3 = document.getElementById('B1').value;
    let vNum4 = document.getElementById('C1').value;
    let conta = (Number(vNum2) * (Number(vNum1) ** 2)) + (Number(vNum3) * Number(vNum1)) + Number(vNum4)
    let resultado5 = document.getElementById('resultado4');
    resultado5.innerHTML = "V<sub>n</sub> = " + conta.toFixed(2);
}