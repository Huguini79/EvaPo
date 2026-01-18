async function conectar() {
    const res = await fetch("/api/conectar");
    const data = await res.json();

    if(data.ok) {
        alert("CONEXIÓN EXITOSA AL SERVIDOR DE BASE DE DATOS");

        window.location.href = "logoreg.html";

    } else {
        alert("ERROR: HUBO UN ERROR AL CONECTARSE AL SERVIDOR DE BASE DE DATOS <- PARECE QUE LA BASE DE DATOS NO RESPONDE");
    }

}

function acceder_al_registro() {
    window.location.href = "registro.html";
}