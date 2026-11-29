function pegarValor() {
    let Massa = document.getElementById('M').value;
    let Gravidade = document.getElementById('G').value;
    let Altura = document.getElementById('H').value;
    let resultado = Number(Massa) * Number(Gravidade) * Number(Altura);
    let resultado1 = document.getElementById('resultado');
    resultado1.innerHTML = "E<sub>pg</sub> = " + resultado.toFixed(2) + " J";
  }

function pegarValor1() {
    let Energia = document.getElementById('EPG').value;
    let Gravidade1 = document.getElementById('G1').value;
    let Altura1 = document.getElementById('H1').value;
    let resultado2 = Number(Energia) / (Number(Gravidade1) * Number(Altura1));
    if(!isFinite(resultado2)){
      resultado2 = 0;
    }
    let resultado3 = document.getElementById('resultado1');
    resultado3.textContent = "m = " + resultado2.toFixed(2) + " Kg";
  }

function pegarValor2() {
    let Energia1 = document.getElementById('EPG1').value;
    let Gravidade2 = document.getElementById('G2').value;
    let Massa1 = document.getElementById('M1').value;
    let resultado4 = Number(Energia1) / (Number(Gravidade2) * Number(Massa1));
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "h = " + resultado4.toFixed(2) + " M";
  }

function pegarValor3() {
    let Energia2 = document.getElementById('EPG2').value;
    let Altura2 = document.getElementById('H2').value;
    let Massa2 = document.getElementById('M2').value;
    let resultado6 = Number(Energia2) / (Number(Altura2) * Number(Massa2));
    if(!isFinite(resultado6)){
      resultado6 = 0;
    }
    let resultado7 = document.getElementById('resultado3');
    resultado7.textContent = "g = " + resultado6.toFixed(2) + " M/S ²";
  }