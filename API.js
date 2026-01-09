async function buscarEjercicios() {
    const busqueda = document.getElementById("inputBusqueda").value.toLowerCase();
    const contenedor = document.getElementById("contenedor-ejercicios");

    if (!busqueda) return;
    contenedor.innerHTML = '<p class="text-center text-warning w-100">Cargando guía completa...</p>';

    try {
        const respuesta = await fetch("https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json");
        const ejercicios = await respuesta.json();

        const filtrados = ejercicios.filter(ex => ex.name.toLowerCase().includes(busqueda)).slice(0, 6);
        contenedor.innerHTML = ""; 

        filtrados.forEach(ejer => {
            const instrucciones = ejer.instructions.join(" ");

            contenedor.innerHTML += `
                <div class="col-md-6 mb-4">
                    <div class="card bg-dark text-white border-warning h-100 shadow">
                        <div class="bg-black d-flex align-items-center justify-content-center" style="height: 300px; border-bottom: 2px solid #ffcc4d;">
                            <img src="https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/${ejer.id}/0.jpg" 
                                 class="img-fluid" 
                                 style="max-height: 100%; max-width: 100%; object-fit: contain;"
                                 onerror="this.src='https://via.placeholder.com/400x300?text=Imagen+No+Disponible'">
                        </div>
                        
                        <div class="card-body d-flex flex-column">
                            <h4 class="text-warning fw-bold">${ejer.name.toUpperCase()}</h4>
                            <p class="small mb-2"><strong>Músculos:</strong> ${ejer.primaryMuscles.join(", ")} | <strong>Equipo:</strong> ${ejer.equipment || 'N/A'}</p>
                            
                            <div class="p-3 bg-secondary rounded flex-grow-1" style="font-size: 0.85rem; max-height: 120px; overflow-y: auto; border-left: 4px solid #ffcc4d;">
                                <strong>Técnica:</strong><br>
                                ${instrucciones}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error:", error);
        contenedor.innerHTML = '<p class="text-danger text-center w-100">Hubo un error al cargar los datos.</p>';
    }
}