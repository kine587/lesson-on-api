const pokemonsContainer = document.getElementById("pokemons-container");

const pokemon_api_url = "https://pokeapi.co/api/v2";

let page = 1;

let pokemonList = [];

/* store some states
isShiny - boolean
direction - string
female/male - string
*/

//fetch pokemon service
const fetchPokemons = async (limit, offset) => {
  try {
    const response = await fetch(
      `${pokemon_api_url}/pokemon?limit=${limit}&offset=${offset}`
    );
    const jsonBody = await response.json();
    return jsonBody.results.map((pokemon) => ({
      ...pokemon,
      isShiny: false,
      direction: "front",
      sex: "male",
    }));
  } catch {
    err;
  }
  {
    return [];
    // throw new Error{`not able to fetch pokemon ${err.message}`}
  }
};

// ...spread operator

const fetchPokemon = async (url) => {
  const response = await fetch(url);
  const jsonBody = await response.json();
  return jsonBody;
};

const nextPageButton = () => {
  const nextPageBtn = document.createElement("button");
  nextPageBtn.textContent = "Next page";
  nextPageBtn.addEventListener("click", () => {
    page++;
    renderPage();
  });
  return nextPageBtn;
};

const previousPageBtn = () => {
  const previousPageBtn = document.createElement("button");
  previousPageBtn.textContent = "Previous page";
  previousPageBtn.addEventListener("click", () => {
    if (page <= 1) {
      return;
    }
    page--;
    renderPage();
  });
  return previousPageBtn;
};

const renderPokemonImage = (pokemonObj, shiny, sex, direction) => {
  // let imageSource = undefined;

  /* acont for
  isShiny
  male or female
  what direction
   */

  if (sex === "male") {
    return shiny
      ? direction === "front"
        ? pokemonObj.sprites.front_shiny
        : pokemonObj.sprites.back_shiny
      : direction === "front"
      ? pokemonObj.sprites.front_default
      : pokemonObj.sprites.back_default;
  } else {
    return shiny
      ? direction === "front"
        ? pokemonObj.sprites.front_shiny_female
        : pokemonObj.sprites.back_shiny_female
      : direction === "front"
      ? pokemonObj.sprites.front_female
      : pokemonObj.sprites.back_female;
  }
};

const buildPage = async (pokemons) => {
  pokemonsContainer.replaceChildren();
  // pokemonsContainer.innerHTML = "";
  for (let pokemon of pokemons) {
    // fetch pokemon
    const pokemonData = await fetchPokemon(pokemon.url);

    const pokemonCard = document.createElement("div");
    const pokemonImg = document.createElement("img");
    pokemonImg.src = pokemonData.sprites.front_default;
    pokemonImg.height = 100;
    pokemonImg.width = 100;

    const pokemonName = document.createElement("h1");
    pokemonName.textContent = pokemonData.name;
    //make it so that its disabeled if cant go furter

    const rotateDirection = document.createElement("button");
    rotateDirection.textContent = "rotate pokemon";
    rotateDirection.addEventListener("click", () => {
      pokemon.direction = pokemon.direction === "front" ? "back" : "front";
      pokemonImg.src = renderPokemonImage(
        pokemonData,
        pokemon.isShiny,
        pokemon.sex,
        pokemon.direction
      );
    });

    const toggleShiny = document.createElement("button");
    toggleShiny.textContent = "Toggle Shiny";
    toggleShiny.addEventListener("click", () => {
      pokemon.isShiny = !pokemon.isShiny;
      pokemonImg.src = renderPokemonImage(
        pokemonData,
        pokemon.isShiny,
        pokemon.sex,
        pokemon.direction
      );
    });

    const swapGenderBtn = document.createElement("button");
    swapGenderBtn.textContent = "swap gender";
    swapGenderBtn.addEventListener("click", () => {
      pokemon.sex = pokemon.sex === "male" ? "female" : "male";
      pokemonImg.src = renderPokemonImage(
        pokemonData,
        pokemon.isShiny,
        pokemon.sex,
        pokemon.direction
      );
    });

    pokemonCard.append(
      pokemonImg,
      pokemonName,
      rotateDirection,
      toggleShiny,
      swapGenderBtn
    );
    pokemonsContainer.append(pokemonCard);
  }
  pokemonsContainer.append(previousPageBtn(), nextPageButton());
};

const renderPage = async () => {
  let pokemonList = await fetchPokemons(10, (page - 1) * 10);
  await buildPage(pokemonList); // limit 99999
};

renderPage().then(); // <--

/*
methods:
-get - get stuff
-post - new info 
-put - new value but cant change (modify the spesific data/wanted and overrides anything else)
-patch - patch a value (modify the spesific/wanted data)
-delete - deletes
*/
