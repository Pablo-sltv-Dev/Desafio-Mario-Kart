# 🏁 Simulador de Corrida - Node.js

Este projeto é um simulador simples de corrida inspirado em jogos como Mario Kart, desenvolvido em Node.js para praticar conceitos básicos de programação.

---

## 🚀 Objetivo

Simular uma corrida entre dois personagens, onde cada rodada possui um tipo de pista diferente que influencia o desempenho dos competidores.

---

## 🧠 Conceitos praticados

* Classes e objetos (POO)
* Métodos e atributos
* Estruturas de repetição (`while`)
* Condicionais (`if`)
* Funções
* Geração de números aleatórios (`Math.random`)
* Execução com Node.js

---

## 🎮 Como funciona

* Dois personagens são escolhidos aleatoriamente
* A corrida acontece em várias rodadas
* Cada rodada pode ser:

  * 🏎️ **Reta** → usa Velocidade
  * 🌀 **Curva** → usa Manobrabilidade
  * 💥 **Confronto** → usa Poder

---

## ⚙️ Regras da corrida

* A cada rodada, cada jogador rola um dado (1 a 6)
* O valor do dado é somado ao atributo correspondente
* Quem tiver o maior valor ganha a rodada
* O vencedor ganha +1 ponto
* Ganha quem chegar a 5 pontos primeiro

---

## 📦 Estrutura do projeto

```bash
📁 projeto
|__src\
|     |__ 📄 index.js
|__📄 package.json
```

---

## ▶️ Como executar

1. Instale o Node.js
2. Clone o repositório ou baixe os arquivos
3. No terminal, execute:

```bash
node index.js
```

---

## 🧩 Personagens

Cada personagem possui 3 atributos:

* Velocidade
* Manobrabilidade
* Poder

Exemplo:

```js
const mario = new Personagem("Mario", 4, 3, 3);
```

---

## 📌 Exemplo de saída

```bash
🏁 Corrida entre Mario vs Bowser!

Rodada 1
🌀 Curva!
Mario tirou 6
Bowser tirou 4
Mario levou essa!

...

🏆 Resultado final:
Mario venceu!
```

---

## 💡 Possíveis melhorias

* Evitar personagens repetidos
* Adicionar mais personagens
* Criar sistema de ranking
* Implementar modo campeonato
* Melhorar a interface do terminal

---

## 👨‍💻 Autor: **Pablo**

Projeto desenvolvido para fins de aprendizado em Node.js 🚀
