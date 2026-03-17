// personagem deve conter: Velocidade | Manobrabilidade | Poder
class Personagem{
    constructor(nome, velocidade, manobrabilidade, poder){
        this.Nom_E = nome
        this.Velocidad_E = velocidade
        this.Manobrabilidad_E = manobrabilidade
        this.Pode_R = poder
    }
    exibir(){
        return `___\nNome:${this.Nom_E}, \nVelocidade: ${this.Velocidad_E}, \nManobrabilidade: ${this.Manobrabilidad_E}, \nPoder: ${this.Pode_R}\n___`
    }
    nombre(){
        return this.Nom_E
    }
    reta(){
        return Math.floor(Math.random() * 6)+1 + this.Velocidad_E
    }
    curva(){
        return Math.floor(Math.random() * 6)+1 + this.Manobrabilidad_E
    }
    confronto(){
        return Math.floor(Math.random() * 6)+1 + this.Pode_R
    }
}


const avtr_Mario = new Personagem("Mario", 4,3,3 );


const avtr_Peach = new Personagem("Peach", 3, 4, 2);

const avtr_Yoshi = new Personagem("Yoshi", 2, 4, 3);

const avtr_Bowser = new Personagem("Bowser", 5, 2, 5);

const avtr_Luigi = new Personagem("Luigi", 3, 4, 4);

const avtr_DonkeyKong = new Personagem("Donkey Kong", 2, 2, 5);


// console.log(`Mario irá confrontar\nEle Rolou o Dado e deu: ${avtr_Mario.confronto()}`)

function escolha(){
    const i = Math.floor(Math.random() * 6) + 1
    if (i === 1){
        return avtr_Mario
    }
    if (i === 2){
        return avtr_Peach
    }
    if (i === 3){
        return avtr_Yoshi
    }
    if (i === 4){
        return avtr_Bowser
    }
    if (i === 5){
        return avtr_Luigi
    }
    if (i === 6){
        return avtr_DonkeyKong
    }
}
function corrida(one, second){
    let pt_one = 0;
    let pt_second = 0;
    let rodada = 0
    while(true){
        if (pt_one ===5 || pt_second ===5){
            break
            // if(pt_one ===5)
        }else{
            console.log(`roda numero: ${rodada}`)
            const i = Math.floor(Math.random() * 3) + 1
            
            if (i === 1){
                rodada++
                const x = one.curva();
                const y = second.curva();
                if (x > y){
                     pt_one++
                     console.log(`${one.nombre()} levou essa\n`)
                }
                if (y>x){
                     pt_second++
                     console.log(`${second.nombre()} passou o carro \n `)

                }
                
            }
            if (i === 2){
                rodada++

                const x = one.confronto();
                const y = second.confronto();
                if (x > y){
                     pt_one++
                     console.log(`\n${one.nombre()} tá levando a melhor!\n`)

                }
                if (y>x){
                     pt_second++
                     console.log(`${one.nombre()} anotou a placa do${second.nombre()} \n `)
                     
                }
                
            }
            if (i === 3){
                rodada++

                const x = one.reta();
                const y = second.reta();
                if (x > y){
                     pt_one++
                     console.log(`\n ${second.nombre()} nem tá perto do ${one.nombre()} \n`)

                    }
                    if (y>x){
                        pt_second++
                        console.log(`${second.nombre()} tá levando a melhor \n `)
                }
                
            }
        } // ELSE
    }// WHILE
    if (pt_one === 5){
        return `O jogador ${one.nombre()} ganhou!!`
    }
    if(pt_second === 5){
        
        return `O jogador ${second.nombre()} ganhou!!`
    }
}

function jogar(){
    const Player_one = escolha()
    
    // console.log(`O jogador 1 é:\n${Player_one.exibir()}`)
    const Player_second = escolha()
    // console.log(`O jogador 2 é:\n${Player_second.exibir()}`)
    const resu_corrida = corrida(Player_one, Player_second)
    while (Player_one === Player_second){const Player_second = escolha()}
    return resu_corrida
}





console.log(jogar())