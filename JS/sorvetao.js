function pegarValor() {
    let EspacoInicial = document.getElementById('So').value;
    let VelocidadeInicial = document.getElementById('Vo').value;
    let Aceleração = document.getElementById('A').value;
    let Tempo = document.getElementById('T').value;
    let resultado = Number(EspacoInicial) + Number(VelocidadeInicial) * Number(Tempo) + ((Number(Aceleração) * Number(Tempo) ** 2 ) / 2);
    let resultado1 = document.getElementById('resultado');
    resultado1.textContent = "S = " + resultado.toFixed(2) + " M";
  }

function pegarValor1() {
    let Espaco = document.getElementById('S').value;
    let VelocidadeInicial1 = document.getElementById('Vo1').value;
    let Aceleração1 = document.getElementById('A1').value;
    let Tempo1 = document.getElementById('T1').value;
    let resultado2 = Number(Espaco) - (Number(VelocidadeInicial1) * Number(Tempo1) + ((Number(Aceleração1) * Number(Tempo1) ** 2 ) / 2));
    let resultado3 = document.getElementById('resultado1');
    resultado3.innerHTML = "S<sub>o</sub> = " + resultado2.toFixed(2) + " M";
  }

function pegarValor2() {
    let s = Number(document.getElementById('S1').value);
    let vo = Number(document.getElementById('Vo2').value);
    let a = Number(document.getElementById('A2').value);
    let so = Number(document.getElementById('So1').value);
    let resultado5 = document.getElementById('resultado2');
    if (a === 0) {
      if (vo === 0) {
        resultado5.textContent = "Sem solução única (a = 0 e vo = 0)";
        return;
      }
      let t = (s - so) / vo;
      if (t < 0) {
        resultado5.textContent = "Sem solução física (t < 0)";
      } else {
        resultado5.textContent = "t = " + t.toFixed(2) + " S";
      }
      return;
    }
    let A = a / 2;
    let B = vo;
    let C = so - s;
    let delta = (B ** 2) - 4 * A * C;
    if (delta < 0) {
      resultado5.textContent = "Sem solução real (Δ < 0)";
      return;
    }
    let raiz = delta ** 0.5;
    let t1 = (-B + raiz) / (2 * A);
    let t2 = (-B - raiz) / (2 * A);
    let validos = [t1, t2].filter(function(t) { return t >= 0; }).sort(function(x, y) { return x - y; });
    if (validos.length === 0) {
      resultado5.textContent = "Sem solução física (t < 0)";
    } else if (validos.length === 1 || Math.abs(validos[0] - validos[1]) < 1e-9) {
      resultado5.textContent = "t = " + validos[0].toFixed(2) + " S";
    } else {
      resultado5.textContent = "t1 = " + validos[0].toFixed(2) + " S | t2 = " + validos[1].toFixed(2) + " S";
    }
  }

function pegarValor3() {
    let Espaco2 = document.getElementById('S2').value;
    let EspacoInicial2 = document.getElementById('So2').value;
    let VelocidadeInicial3 = document.getElementById('Vo3').value;
    let Tempo2 = document.getElementById('T2').value;
    let resultado6 = 2 * (Number(Espaco2) - Number(EspacoInicial2) - Number(VelocidadeInicial3) * Number(Tempo2)) / (Number(Tempo2) ** 2 );
    if(!isFinite(resultado6)){
      resultado6 = 0;
    }
    let resultado7 = document.getElementById('resultado3');
    resultado7.textContent = "a = " + resultado6.toFixed(2) + " M/S²";
  }

function pegarValor4() {
    let Espaco3 = document.getElementById('S3').value;
    let EspacoInicial3 = document.getElementById('So3').value;
    let Aceleração3 = document.getElementById('A3').value;
    let Tempo3 = document.getElementById('T3').value;
    let resultado8 = ((Number(Espaco3) - Number(EspacoInicial3)) - ((Number(Aceleração3) * (Number(Tempo3) ** 2)) / 2)) / Number(Tempo3);
    if(!isFinite(resultado8)){
      resultado8 = 0;
    }
    let resultado9 = document.getElementById('resultado4');
    resultado9.innerHTML = "v<sub>o</sub> = " + resultado8.toFixed(2) + " M/S";
  }