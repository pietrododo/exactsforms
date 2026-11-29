function pegarValor() {
    let vNum1 = document.getElementById('A').value;
    let vNum2 = document.getElementById('B').value;
    let vA;
    if (vNum1 >= 0){
        vA = 'Crescente';
    }else{
        vA = 'Decrescente';
    }
    let vY = vNum2;
    let vX = (-vNum2) / vNum1;
    let resultado1 = document.getElementById('resultado');
    resultado1.textContent = "A = " + vA;
    if(!isFinite(vX)){
      vX = 0;
    }
    let resultado2 = document.getElementById('resultado1');
    resultado2.textContent = "x = " + vX.toFixed(2) + " | " + "y = " + vY;
  }



function pegarValor1() {
    let vNum3 = document.getElementById('X').value;
    let vNum4 = document.getElementById('A2').value;
    let vNum5 = document.getElementById('B2').value;
    let conta = (Number(vNum4) * Number(vNum3)) + Number(vNum5);
    let resultado3 = document.getElementById('resultado2');
    resultado3.innerHTML = "V<sub>n</sub> = " + conta.toFixed(2);
}
