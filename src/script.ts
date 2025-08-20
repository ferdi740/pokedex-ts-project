// Blueprint untuk struktur data Pokemon yang akan kita proses
interface Pokemon {
    id: number;
    name: string;
    image: string;
}

// Menemukan container utama di HTML
const pokedexContainer = document.getElementById('pokedex-container') as HTMLDivElement;

// Fungsi untuk mengambil data 151 Pokemon
const fetchPokemons = async (): Promise<void> => {
    try {
        // API call untuk mendapatkan daftar 151 pokemon pertama
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await response.json();

        // data.results adalah array berisi { name, url }. Kita butuh detail dari setiap url.
        // Kita gunakan Promise.all untuk menjalankan semua fetch detail secara paralel
        // agar lebih cepat daripada mengambilnya satu per satu.
        const pokemonPromises = data.results.map(async (p: { name: string, url: string }) => {
            const res = await fetch(p.url);
            const details = await res.json();
            // Kita buat objek Pokemon sesuai blueprint kita
            return {
                id: details.id,
                name: details.name,
                image: details.sprites.front_default
            };
        });

        // Menunggu semua promise (fetch detail) selesai
        const pokemons: Pokemon[] = await Promise.all(pokemonPromises);
        
        // Setelah semua data terkumpul, tampilkan
        displayPokemons(pokemons);

    } catch (error) {
        console.error("Gagal mengambil data Pokemon:", error);
        pokedexContainer.innerHTML = "<p>Gagal memuat data. Coba refresh halaman.</p>";
    }
};

// Fungsi untuk menampilkan Pokemon ke halaman
const displayPokemons = (pokemons: Pokemon[]): void => {
    // Ubah setiap objek pokemon menjadi string HTML
    const pokemonHTML = pokemons
        .map(pokemon => `
            <div class="pokemon-card">
                <img src="${pokemon.image}" alt="Gambar ${pokemon.name}">
                <h2>${pokemon.name}</h2>
                <p>#${pokemon.id.toString().padStart(3, '0')}</p>
            </div>
        `)
        .join(''); // Gabungkan semua string HTML menjadi satu string besar

    // Masukkan string HTML besar itu ke dalam container
    pokedexContainer.innerHTML = pokemonHTML;
};

// Jalankan fungsi utama saat script dimuat
fetchPokemons();