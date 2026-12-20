function pegarValor() {
    let VelocidadeInicial = document.getElementById('Vo').value;
    let Aceleração = document.getElementById('A').value;
    let Espaco = document.getElementById('S').value;
    let resultado = (Number(VelocidadeInicial) ** 2) + 2 * Number(Aceleração) * Number(Espaco);
    let resultado1 = document.getElementById('resultado');
    if (resultado < 0) {
        resultado1.textContent = "v ² = " + resultado.toFixed(2) + " M²/S² | Sem solução real para v";
        return;
    }
    let resultadoR = Number(resultado) ** 0.5;
    resultado1.textContent = "v ² = " + resultado.toFixed(2) + " M²/S²" + " | " + "v = " + resultadoR.toFixed(2) + " M/S";
}

function pegarValor1() {
    let Velocidade = document.getElementById('V').value;
    let Aceleração1 = document.getElementById('A1').value;
    let Espaco1 = document.getElementById('S1').value;
    let voQuadrado = (Number(Velocidade) ** 2) - 2 * Number(Aceleração1) * Number(Espaco1);
    let resultado3 = document.getElementById('resultado1');
    if (voQuadrado < 0) {
        resultado3.textContent = "Sem solução real (v₀² < 0)";
        return;
    }
    let resultado2 = voQuadrado ** 0.5;
    resultado3.innerHTML = "v<sub>o</sub> = " + resultado2.toFixed(2) + " M/S";
}

function pegarValor2() {
    let Velocidade1 = document.getElementById('V1').value;
    let VelocidadeInicial1 = document.getElementById('Vo1').value;
    let Espaco2 = document.getElementById('S2').value;
    let resultado4 = ((Number(Velocidade1) ** 2) - (Number(VelocidadeInicial1) ** 2)) / (2 * Number(Espaco2));
    if (!isFinite(resultado4)) {
        resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "a = " + resultado4.toFixed(2) + " M/S²";
}

function pegarValor3() {
    let Velocidade2 = document.getElementById('V2').value;
    let VelocidadeInicial2 = document.getElementById('Vo2').value;
    let Aceleração2 = document.getElementById('A2').value;
    let resultado6 = ((Number(Velocidade2) ** 2) - (Number(VelocidadeInicial2) ** 2)) / (2 * Number(Aceleração2));
    if (!isFinite(resultado6)) {
        resultado6 = 0;
    }
    let resultado7 = document.getElementById('resultado3');
    resultado7.textContent = "ΔS = " + resultado6.toFixed(2) + " M";
}
