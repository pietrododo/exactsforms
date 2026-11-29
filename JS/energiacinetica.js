function pegarValor() {
    let Massa = document.getElementById('M').value;
    let Velocidade = document.getElementById('V').value;
    let resultado = (Number(Massa) * (Number(Velocidade) ** 2)) / 2;
    let resultado1 = document.getElementById('resultado');
    resultado1.innerHTML = "E<sub>c</sub> = " + resultado.toFixed(2) + " J";
  }

function pegarValor1() {
    let Energia = document.getElementById('EC').value;
    let Velocidade1 = document.getElementById('V1').value;
    let resultado2 = (2 * Number(Energia)) / (Number(Velocidade1) ** 2);
    if(!isFinite(resultado2)){
      resultado2 = 0;
    }
    let resultado3 = document.getElementById('resultado1');
    resultado3.textContent = "m = " + resultado2.toFixed(2) + " Kg";
  }

function pegarValor2() {
    let Energia1 = document.getElementById('EC1').value;
    let Massa1 = document.getElementById('M1').value;
    let resultado4 = ((2 * Number(Energia1)) / (Number(Massa1))) ** 0.5;
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "v = " + resultado4.toFixed(2) + " M/S";
  }