const apiKey = 'bd4a41d0a7msh8607f3352baad5cp1386cbjsn9674b273e82c'; // Tu clave de API
const apiHost = 'streaming-availability.p.rapidapi.com';


async function obtenerCartelera() {
    try {
        document.getElementById('loadingSpinner').style.display = 'flex'; // Muestra el spinner

        const url = `https://${apiHost}/v2/movies/lookup`; // Endpoint correcto
        const headers = {
            'X-RapidAPI-Host': apiHost,
            'X-RapidAPI-Key': apiKey
        };

        const response = await fetch(url, { method: 'GET', headers: headers });
        const data = await response.json();
        mostrarCartelera(data);
    } catch (error) {
        console.error('Error al obtener la cartelera:', error);
        alert('Hubo un error al cargar la cartelera. Intenta nuevamente.');
    } finally {
        document.getElementById('loadingSpinner').style.display = 'none'; // Ocultar el spinner
    }
}


function mostrarCartelera(data) {
    const cartelera = document.getElementById('cartelera');
    cartelera.innerHTML = ''; 

    if (data && data.results && data.results.length > 0) {
        const moviesToShow = data.results.slice(0, 5); 

        moviesToShow.forEach(movie => {
            const poster = movie.poster || 'ruta/a/imagen/por/defecto.jpg'; 
            const overview = movie.overview ? movie.overview.slice(0, 100) + '...' : 'Sin descripción';
            const genres = movie.genres ? movie.genres.join(', ') : 'Desconocido';

            const movieCard = document.createElement('div');
            movieCard.classList.add('movie-card', 'bg-gray-800', 'hover:shadow-lg', 'transition-all', 'duration-300');

            movieCard.innerHTML = `
                <img class="w-full h-56 object-cover" src="${poster}" alt="${movie.title}">
                <div class="p-4">
                    <h3 class="text-2xl font-semibold">${movie.title}</h3>
                    <p class="mt-2 text-gray-400">${overview}</p>
                    <p class="mt-2 text-gray-300">Géneros: ${genres}</p>
                </div>
            `;
            cartelera.appendChild(movieCard);
        });
    } else {
        cartelera.innerHTML = '<p class="text-center text-xl">No se encontraron películas para la cartelera.</p>';
    }
}


async function buscarPelicula() {
    const searchInput = document.getElementById('searchInput').value;
    if (!searchInput) {
        return; 
    }

    document.getElementById('loadingSpinner').style.display = 'flex'; 

    const url = `https://${apiHost}/v2/movies/lookup?title=${searchInput}`; 
    const headers = {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': apiHost
    };

    try {
        const response = await fetch(url, { method: 'GET', headers: headers });
        const data = await response.json();
        if (data.results && data.results.length > 0 && data.results[0].id) {
            const movieId = data.results[0].id;
            obtenerDetallesPelicula(movieId);
        } else {
            document.getElementById('contenido').innerHTML = '<p class="text-center text-xl">No se encontraron películas.</p>';
        }
    } catch (error) {
        console.error('Error al buscar la película:', error);
        alert('Hubo un error al buscar la película. Intenta nuevamente.');
        document.getElementById('loadingSpinner').style.display = 'none'; 
    }
}


async function obtenerDetallesPelicula(movieId) {
    const url = `https://${apiHost}/show/${movieId}`;
    const headers = {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': apiHost
    };

    try {
        const response = await fetch(url, { method: 'GET', headers: headers });
        const data = await response.json();
        mostrarDetallesEnUI(data);
    } catch (error) {
        console.error('Error al obtener detalles de la película:', error);
        alert('Hubo un error al obtener los detalles de la película.');
    }
}


function mostrarDetallesEnUI(movie) {
    const contenido = document.getElementById('contenido');
    contenido.innerHTML = ''; 

    const poster = movie.poster || 'ruta/a/imagen/por/defecto.jpg'; 
    const overview = movie.overview ? movie.overview.slice(0, 100) + '...' : 'Sin descripción';
    const genres = movie.genres ? movie.genres.join(', ') : 'Desconocido';

    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card', 'bg-gray-800', 'hover:shadow-lg', 'transition-all', 'duration-300');

    movieCard.innerHTML = `
        <img class="w-full h-56 object-cover" src="${poster}" alt="${movie.title}">
        <div class="p-4">
            <h3 class="text-2xl font-semibold">${movie.title}</h3>
            <p class="mt-2 text-gray-400">${overview}</p>
            <p class="mt-2 text-gray-300">Géneros: ${genres}</p>
        </div>
    `;
    contenido.appendChild(movieCard);
}


window.onload = obtenerCartelera;
