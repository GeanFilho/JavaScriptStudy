alert('Boas Vindas ao jogo do ACERTE O NÚMERO');
let numeroM = 150;
let numeroS = parseInt(Math.random() * numeroM + 1);
console.log(numeroS);
let chute;
let tentativas = 1;


while( chute != numeroS) {
    chute = prompt(`Digite um número de 1 a ${numeroM}`);

    // Condição de acerto ou erro
    if(numeroS == chute) {
        break;
    } else {
        if(numeroS > chute){
            alert(`O número secreto é maior do que ${chute}`);
        } else {
            alert(`O número secreto é menor do que ${chute}`);
        }
        tentativas++;
    }
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Parabéns, você acertou o número ${numeroS} com ${tentativas} ${palavraTentativa}`);

