function pegarValor() {
    let Constante = document.getElementById('K').value;
    let Deformacao = document.getElementById('X').value;
    let resultado = (Number(Constante) * (Number(Deformacao) ** 2)) / 2;
    let resultado1 = document.getElementById('resultado');
    resultado1.innerHTML = "E<sub>pe</sub> = " + resultado.toFixed(2) + " J";
  }

function pegarValor1() {
    let Energia = document.getElementById('EPE').value;
    let Deformacao1 = document.getElementById('X1').value;
    let resultado2 = 2 * (Number(Energia) / (Number(Deformacao1) ** 2));
    if(!isFinite(resultado2)){
      resultado2 = 0;
    }
    let resultado3 = document.getElementById('resultado1');
    resultado3.textContent = "k = " + resultado2.toFixed(2) + " N/M";
  }

function pegarValor2() {
    let Energia1 = document.getElementById('EPE1').value;
    let Constante1 = document.getElementById('K1').value;
    let resultado4 = (2 * (Number(Energia1) / Number(Constante1))) ** 0.5;
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "x = " + resultado4.toFixed(2) + " M";
  }