function pegarValor() {
    Celsius = document.getElementById("C").value;
    resultado = ((9 * Number(Celsius)) / 5) + 32;
    if(!isFinite(resultado)){
      resultado = 0;
    }
    resultado1 = document.getElementById("resultado").textContent = resultado.toFixed(2) + "°F";
}

function pegarValor1() {
    Fahrenheit = document.getElementById("F").value;
    resultado2 = (5 * (Number(Fahrenheit) - 32)) / 9;
    resultado3 = document.getElementById("resultado1").textContent = resultado2.toFixed(2) + "°C";
}


function pegarValor2() {
    Celsius1 = document.getElementById("C1").value;
    resultado4 = Number(Celsius1) + 273;
    resultado5 = document.getElementById("resultado2").textContent = resultado4.toFixed(2) + "K";
}

function pegarValor3() {
    Celsius2 = document.getElementById("C2").value;
    resultado6 = Number(Celsius2) - 273;
    resultado7 = document.getElementById("resultado3").textContent = resultado6.toFixed(2) + "°C";
}

function pegarValor4() {
    Fahrenheit1 = document.getElementById("F1").value;
    resultado8 = ((5/9) * (Number(Fahrenheit1) - 32)) + 273;
    resultado9 = document.getElementById("resultado4").textContent = resultado8.toFixed(2) + " K";
}

function pegarValor5() {
    Kelvin1 = document.getElementById("K1").value;
    resultado10 = ((9/5) * (Number(Kelvin1) - 273)) + 32;
    resultado11 = document.getElementById("resultado5").textContent = resultado10.toFixed(2) + " °F";
}

function pegarValor6() {
    let Calor = document.getElementById('Q').value;
    let Temperatura = document.getElementById('T').value;
    let resultado12 = Number(Calor) / Number(Temperatura);
    if(!isFinite(resultado12)){
      resultado12 = 0;
    }
    let resultado13 = document.getElementById('resultado6');
    resultado13.innerHTML = resultado12.toFixed(2) + " Cal/°C";
  }

function pegarValor7() {
    let Calor1 = document.getElementById('Q1').value;
    let Temperatura1 = document.getElementById('T1').value;
    let Massa = document.getElementById('M').value;
    let resultado14 = Number(Calor1) / (Number(Massa) * Number(Temperatura1));
    if(!isFinite(resultado14)){
      resultado14 = 0;
    }
    let resultado15 = document.getElementById('resultado7');
    resultado15.innerHTML = resultado14.toFixed(2) + " Cal/g °C";
  }