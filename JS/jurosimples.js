function pegarValor() {
    let Capital = document.getElementById('C').value;
    let Taxa = document.getElementById('I').value;
    let Tempo = document.getElementById('T').value;
    let resultado = Number(Capital) * Number(Taxa) * Number(Tempo);
    let resultado1 = document.getElementById('resultado');
    resultado1.textContent = "J = " + "R$" + resultado.toFixed(2);
  }

function pegarValor1() {
    let Juros = document.getElementById('J').value;
    let Taxa1 = document.getElementById('I1').value;
    let Tempo1 = document.getElementById('T1').value;
    let resultado2 = Number(Juros) / (Number(Taxa1) * Number(Tempo1));
    if(!isFinite(resultado2)){
      resultado2 = 0;
    }
    let resultado3 = document.getElementById('resultado1');
    resultado3.textContent = "C = " + "R$" + resultado2.toFixed(2);
  }

function pegarValor2() {
    let Juros1 = document.getElementById('J1').value;
    let Capital1 = document.getElementById('C1').value;
    let Tempo2 = document.getElementById('T2').value;
    let resultado4 = (Number(Juros1) / (Number(Capital1) * Number(Tempo2))) * 100;
    if(!isFinite(resultado4)){
      resultado4 = 0;
    }
    let resultado5 = document.getElementById('resultado2');
    resultado5.textContent = "i = " + resultado4.toFixed(1) + "%";
  }

function pegarValor3() {
    let Juros2 = document.getElementById('J2').value;
    let Capital2 = document.getElementById('C2').value;
    let Taxa2 = document.getElementById('I2').value;
    let resultado6 = Number(Juros2) / (Number(Capital2) * Number(Taxa2));
    if(!isFinite(resultado6)){
      resultado6 = 0;
    }
    let resultado7 = document.getElementById('resultado3');
    resultado7.textContent = "t = " + resultado6.toFixed(2) + " Anos";
  }