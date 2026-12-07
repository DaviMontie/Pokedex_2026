    const btnEnviar = document.getElementById("submit")
    const btnAleatorio = document.getElementById("aleatorio")
    const campo = document.getElementById("procura")
    const conteudo = document.getElementById("conteudo")
    const mensagem = document.getElementById("mensagem")
    const form = document.getElementById("formulario")

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        ProcurarPokemon(campo.value.toLowerCase().trim())
    })
    btnAleatorio.addEventListener('click', (e)=>{
      e.preventDefault();
      let numero = Math.floor(Math.random() * 1025)+1
      ProcurarPokemon(numero)
    })



    function ProcurarPokemon(nome) {
        if (nome === "") {
            mensagem.innerText = "Digite o nome de um Pokémon!"
            return
        }

        conteudo.classList.add("oculto")
        mensagem.innerText = "Carregando Pokémon..."
        mensagem.classList.add("carregando")
        btnEnviar.disabled = true

        fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
            .then(resposta => resposta.json())
            .then(dados => {
                console.log(dados)

                const Imagem = document.querySelector("#conteudo img")
                const Nome = document.querySelector("#conteudo h1")
                const Altura = document.getElementById("Altura")
                const Peso = document.getElementById("Peso")
                const Tipos = document.getElementById("Tipos")
                const Habilidades = document.getElementById("Habilidades")
                const Atributos = document.querySelectorAll("#atributos .barra-Filha")

                // IMAGEM
                Imagem.src = dados.sprites.front_default

                // NOME - ID
                Nome.innerText = dados.id + " - " + dados.name.toUpperCase()

                // ALTURA
                Altura.innerText = "Ele tem " + dados.height / 10 + "m de Altura"

                // PESO
                Peso.innerText = "Ele tem " + dados.weight / 10 + "Kg de Peso"

                // TIPOS
                let numerosTipo = []
                dados.types.forEach(element => {
                    // corta, verifica se o último elemento é um número e pega ele
                    numerosTipo.push(element.type.url.split("/").filter(Boolean).pop());
                });

                let imagensTipos = ""
                numerosTipo.forEach((numero, index) => {
                    imagensTipos += `<div><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-vi/omega-ruby-alpha-sapphire/${numero}.png" alt="${dados.types[index].type.name}" ></div>`
                });
                Tipos.innerHTML = imagensTipos

                // HABILIDADES
                let textoHabilidades = ""
                dados.abilities.forEach(element => {
                    textoHabilidades += `<div class="habilidade">${element.ability.name}</div>`
                });
                Habilidades.innerHTML = textoHabilidades

                // ATRIBUTOS 


                const ordemIndicesAPI = [0, 2, 1, 5];

                for (let index = 0; index < ordemIndicesAPI.length; index++) {
                    const indiceAPI = ordemIndicesAPI[index];
                    const valorStatus = dados.stats[indiceAPI].base_stat;
                    const larguraBarra = valorStatus > 100 ? 100 : valorStatus;
                    Atributos[index].style.width = larguraBarra + "%";
                    Atributos[index].innerText = valorStatus;
                }

            
                conteudo.classList.remove("escondido")
                setTimeout(() => {
                    conteudo.classList.remove("oculto")
                    mensagem.innerText = ""
                }, 30)
            })
            .catch(erro => {
                mensagem.innerText = "Pokémon não encontrado!"
                console.error(erro)
            })
            .finally(() => {
                mensagem.classList.remove("carregando")
                btnEnviar.disabled = false
                campo.focus()
            });
    }
