function pegarValor() {
    let EspacoInicial = document.getElementById('So').value;
    let Velocidade = document.getElementById('V').value;
    let Tempo = document.getElementById('T').value;
    let resultado = Number(EspacoInicial) + Number(Velocidade) * Number(Tempo);
    let resultado1 = document.getElementById('resultado');
    resultado1.textContent = "S = " + resultado.toFixed(2) + " M";
  }

function pegarValor1() {
    let Espaco = document.getElementById('S').value;
    let Velocidade1 = document.getElementById('V1').value;
    let Tempo1 = document.getElementById('T1').value;
    let resultado2 = Number(Espaco) - Number(Velocidade1) * Number(Tempo1);
    let resultado3 = document.getElementById('resultado1');
    resultado3.innerHTML = "S<sub>o</sub> = " + resultado2.toFixed(2) + " M";
  }

function pegarValor2() {
    let Espaco1 = document.getElementById('S1').value;
    let EspacoInicial1 = document.getElementById('So1').value;
    let Tempo2 = document.getElementById('T2').value;
    let resultado4 = (Number(Espaco1) - Number(EspacoInicial1)) / Number(Tempo2);
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "v = " + resultado4.toFixed(2) + " M/S";
  }

function pegarValor3() {
    let Espaco2 = document.getElementById('S2').value;
    let EspacoInicial2 = document.getElementById('So2').value;
    let Velocidade2 = document.getElementById('V2').value;
    let resultado6 = (Number(Espaco2) - Number(EspacoInicial2)) / Number(Velocidade2);
    if(!isFinite(resultado6)){
      resultado6 = 0;
    }
    let resultado7 = document.getElementById('resultado3');
    resultado7.textContent = "t = " + resultado6.toFixed(2) + " S";
  }