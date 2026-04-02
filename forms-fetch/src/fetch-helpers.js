export const getRandomPokemon = async () => {
  try {
    // 1. Build a random ID between 1 and 150
    const id = Math.floor(Math.random() * 150) + 1;

    // 2. Fetch the data
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    // 3. console.log(data) here to explore the shape!

    // 4. Pull out what you need
    const pokemonObj = {
      name: data.name,
      types: data.types.map(t => t.type.name).join(', '),
      sprite: data.sprites.front_default,
    };

    return { data: pokemonObj, error: null };

  } catch (error) {
    return { data: null, error };
  }
};
  

export const postDiscoveredPokemon = async (formData) => {
  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    return { data: data, error: null };

  } catch (error) {
    return { data: null, error: error };
  }
};