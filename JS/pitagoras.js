function pegarValor() {
    let cateto1 = document.getElementById('B').value;
    let cateto2 = document.getElementById('C').value;
    let resultado = (Number(cateto1) ** 2) + (Number(cateto2) ** 2);
    let resultado0 = Number(resultado) ** 0.5;
    if(!isFinite(resultado0)){
      resultado0 = 0;
    }
    let resultado1 = document.getElementById('resultado').textContent = "a ² = " + resultado.toFixed(2) + "ㅤ|ㅤ" + "a = " + resultado0.toFixed(2);
}

function pegarValor1() {
    let hipotenusa = document.getElementById('A').value;
    let cateto3 = document.getElementById('C1').value;
    let resultado2 = (Number(hipotenusa) ** 2) - (Number(cateto3) ** 2);
    if (resultado2 < 0) {
        document.getElementById('resultado1').textContent = "Sem solução real (hipotenusa menor que o cateto)";
        return;
    }
    let resultado22 = Number(resultado2) ** 0.5;
    document.getElementById('resultado1').textContent = "b ² = " + resultado2.toFixed(2) + "ㅤ|ㅤ" + "b = " + resultado22.toFixed(2);
}