function pegarValor() {
    let DeltaS = document.getElementById('S').value;
    let DeltaT = document.getElementById('T').value;
    let resultado = Number(DeltaS) / Number(DeltaT);
    if(!isFinite(resultado)){
      resultado = 0;
    }
    let resultado1 = document.getElementById('resultado');
    resultado1.innerHTML = "V<sub>m</sub> = " + resultado.toFixed(2) + " M/S";
  }

function pegarValor1() {
    let Velocidade = document.getElementById('Vm').value;
    let DeltaT2 = document.getElementById('T1').value;
    let resultado2 = Number(Velocidade) * Number(DeltaT2);
    let resultado3 = document.getElementById('resultado1');
    resultado3.textContent = "ΔS = " + resultado2.toFixed(2) + " M";
}

function pegarValor2() {
    let Velocidade2 = document.getElementById('Vm1').value;
    let DeltaS2 = document.getElementById('S1').value;
    let resultado4 = Number(DeltaS2) / Number(Velocidade2);
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "Δt = " + resultado4.toFixed(2) + " S";
}

