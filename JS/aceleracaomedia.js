function pegarValor() {
    let DeltaV = document.getElementById('V').value;
    let DeltaT = document.getElementById('T').value;
    let resultado = Number(DeltaV) / Number(DeltaT);
    if(!isFinite(resultado)){
      resultado = 0;
    }
    let resultado1 = document.getElementById('resultado');
    resultado1.innerHTML = "a<sub>m</sub> = " + resultado.toFixed(2) + " M/S ²";
  }

function pegarValor1() {
    let Aceleracao = document.getElementById('Am').value;
    let DeltaT1 = document.getElementById('T1').value;
    let resultado2 = Number(Aceleracao) * Number(DeltaT1);
    let resultado3 = document.getElementById('resultado1');
    resultado3.textContent = "Δv = " + resultado2.toFixed(2) + " M/S";
  }

function pegarValor2() {
    let Aceleracao1 = document.getElementById('Am1').value;
    let DeltaV1 = document.getElementById('V1').value;
    let resultado4 = Number(DeltaV1) / Number(Aceleracao1);
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "t = " + resultado4.toFixed(2) + " S";
  }  