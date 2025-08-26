const pokemonsContainer = document.getElementById("pokemons-container");

const pokemon_api_url = "https://pokeapi.co/api/v2";

let page = 1;

//fetch pokemon service
const fetchPokemons = async (limit, offset) => {
  try {
    const response = await fetch(
      `${pokemon_api_url}/pokemon?limit=${limit}&offset=${offset}`
    );
    const jsonBody = await response.json();
    return jsonBody.results;
  } catch {
    err;
  }
  {
    return [];
    // throw new Error{`not able to fetch pokemon ${err.message}`}
  }
};

const fetchPokemon = async (url) => {
  const response = await fetch(url);
  const jsonBody = await response.json();
  return jsonBody;
};

const nextPageBtn = () => {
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
    page++;
    renderPage();
  });
  return previousPageBtn;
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
    pokemonCard.append(pokemonImg, pokemonName);

    pokemonsContainer.append(pokemonCard);
  }

  pokemonsContainer.append(nextPageBtn);
};

const renderPage = async () => {
  const pokemons = await fetchPokemons(10, (page - 1) * 10);
  await buildPage(pokemons); // limit 99999
};

renderPage().then(); // <--
