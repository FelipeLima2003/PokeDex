const container = document.getElementById("container")


fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
.then(res => res.json())
.then(data => {
        const listaDePokemons = data.results

        const promessasDetalhes = listaDePokemons.map(pokemonAtual => {
            return fetch(pokemonAtual.url).then(res => res.json());
           
        })

        
        return Promise.all(promessasDetalhes);
    
})
.then(pokemonsDetalhados => {
   
    pokemonsDetalhados.forEach(pokemon => {
     
        const nome = pokemon.name
        const imagem = pokemon.sprites.other['official-artwork'].front_default
        const tipo = pokemon.types[0].type.name
        const habilidade = pokemon.abilities[0].ability.name
        const hp = pokemon.stats[0].base_stat
      
        const card = document.createElement("div");
        card.className = "card";
        
        card.innerHTML = `
            <img src="${imagem}" alt="${nome}">
            <h3>${nome}</h3>

            <div class="details-container">
                <div class="details-personagem">
                    <img src="./src/assets/images/pokebola.svg" alt="">
                    <span>HP: ${hp}</span>
                </div>

                <div class="details-personagem">
                    <img src="./src/assets/images/pokebola.svg" alt="">
                    <span>Tipo: ${tipo}</span>
                </div>

                <div class="details-personagem">
                    <img src="./src/assets/images/pokebola.svg" alt="">
                    <span>Habilidade: ${habilidade}</span>
                </div>
            </div>
        `

        container.appendChild(card);
    });
})




    
  