const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class Hero {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "ataque genérico";
        }
        console.log(`O Personagem ${this.nome}, do tipo ${this.tipo}, atacou usando ${ataque}`);
    }
}

rl.question('Digite o nome do herói: ', (nome) => {
    rl.question('Digite a idade do herói: ', (idade) => {
        rl.question('Digite o tipo do herói (mago, guerreiro, monge, ninja): ', (tipo) => {
            const heroi = new Hero(nome, idade, tipo);
            heroi.atacar();
            rl.close();
        });
    });
});