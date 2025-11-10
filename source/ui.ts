import { Jogador } from "./jogador";
import { Jogo } from "./jogo";

export class UI{

    startPOPUP(){
        let nomeJogador1 : string = prompt('Qual é o nome do Jogador 1?')!;
        let nomeJogador2 : string = prompt('Qual é o nome do Jogador 2?')!;
        let jogador1 = new Jogador(nomeJogador1,'x');
        let jogador2 = new Jogador(nomeJogador2,'o');
        let jogo = new Jogo(jogador1,jogador2);

        while(jogo.verificarVitoriaEmpateContinua() == 'continua'){
            alert(jogo.getJogadorAtual().getNome() + ' é a sua vez de jogar!');
            let linha : number = Number(prompt('Qual é a linha da sua jogada?'))!;
            let coluna : number = Number(prompt('Qual é a coluna da sua jogada?'))!;
            while(!jogo.fazerJogada(linha,coluna)){
                alert(jogo.getJogadorAtual().getNome() + ' você nao pode jogar aí');
                linha = Number(prompt('Qual é a linha da sua jogada?'))!;
                coluna = Number(prompt('Qual é a coluna da sua jogada?'))!;
            } 
        }

        let resultado = jogo.verificarVitoriaEmpateContinua();
        if(resultado == 'empate'){
            alert('O jogo terminou em empate!');
        }else{
            alert((resultado as Jogador).getNome() + ' é o vencedor!');
        }
    }
    startHTML(){
        let nomeJogador1 : string = prompt('Qual é o nome do Jogador 1?')!;
        let nomeJogador2 : string = prompt('Qual é o nome do Jogador 2?')!;
        let jogador1 : Jogador= new Jogador(nomeJogador1,'x');
        let jogador2 : Jogador= new Jogador(nomeJogador2,'o');
        let jogo : Jogo= new Jogo(jogador1,jogador2);
        this.addicionarEventLIstener(jogo);
        
    }
    private addicionarEventLIstener(jogo : Jogo) {
        let linhasDEids : Array<string[]> = [["a","b","c"],["d","e","f"],["g","h","i"]];
        linhasDEids.forEach(linhaDEids=>{
            let linha : number= linhasDEids.indexOf(linhaDEids)+1;
            linhaDEids.forEach(id=>{
                let button : HTMLButtonElement = document.getElementById(id) as HTMLButtonElement;
                this.resetButton(button);
                let coluna : number = linhaDEids.indexOf(id)+1;
                console.log(button)
                button.addEventListener("click",(ev:MouseEvent)=>{
                    if(jogo.fazerJogada(linha,coluna)){
                        button.innerHTML=jogo.getJogadorAtual().getSimbolo();
                    }
                    let resultado = jogo.verificarVitoriaEmpateContinua();
                    if(resultado == 'empate'){
                        for(let linha of linhasDEids ){
                            for(let id of linha){
                                this.resetButton(document.getElementById(id) as HTMLButtonElement)
                            }
                        }alert('O jogo terminou em empate!');
                    }else{
                        alert((resultado as Jogador).getNome() + ' é o vencedor!');
                        for(let linha of linhasDEids ){
                            for(let id of linha){
                                this.resetButton(document.getElementById(id) as HTMLButtonElement)
                            }
                        }
                    }
                })              
            })
        })
    }
    private resetButton(button:HTMLButtonElement) {
        button.innerHTML="#"
    }
}