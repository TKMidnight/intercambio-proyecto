function guardarOrganizador() {
    const nombre = document.getElementById('nombreOrganizador').value;
    const incluir = document.getElementById('incluirOrganizador').checked;

    if (nombre.trim() === "") {
        alert("Escribe tu nombre");
        return;
    }

    const datosIntercambio = {
        organizador: nombre,
        incluyeOrganizador: incluir,
        participantes: incluir ? [nombre] : [],
        exclusiones: [],
        evento: {
            nombre: "",
            fecha: "",
            presupuesto: 0
        }
    };

    localStorage.setItem('intercambioUAA', JSON.stringify(datosIntercambio));

    console.log("Datos guardados:", datosIntercambio);
    alert("¡Guardado! Ahora podrías pasar a la lista de invitados.");
    
}