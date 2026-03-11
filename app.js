let listaDeNumerosSorteados = [];
let limiteDeNumerosNaLista = 10
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }

}

function exibirinicio() {
    exibirTexto('h1' , 'Jogo do numero secreto');
    exibirTexto('p' , 'Escolha um numero entre 1 e 10');
}

exibirinicio();

function verificarChute() {
    let chute = document.querySelector('input').value;
   
    if (chute == numeroSecreto) {
        exibirTexto('h1', 'Acertou!');
        let palavratentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemtentativas = `Voce descobriu o numero com ${tentativas} ${palavratentativa}!`;
        exibirTexto('p', mensagemtentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTexto('p', 'O numero é menor');
        } else {
            exibirTexto('p', 'O numero é maior');
        } 
        tentativas++;
        limparcampo();
    }
}

function numeroAleatorio() {
   let numeroEscolhido = parseInt(Math.random() * limiteDeNumerosNaLista + 1);
   let quantidadeDeNumerosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeNumerosNaLista == limiteDeNumerosNaLista) {
        listaDeNumerosSorteados = [];
    }

   if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return numeroAleatorio();
   } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
   }
}

function limparcampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarjogo() {
    numeroSecreto = numeroAleatorio();
    limparcampo();
    tentativas = 1;
    exibirinicio();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
