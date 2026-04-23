// Esperar a que cargue el DOM
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("form-medico");
    const output = document.getElementById("file-output");

    form.addEventListener("submit", function(e){
        e.preventDefault();

        // Obtener valores
        const nombre = document.getElementById("nombre").value;
        const apellidos = document.getElementById("apellidos").value;
        const edad = document.getElementById("edad").value;
        const fechaNacimiento = document.getElementById("fechaNacimiento").value;
        const genero = document.getElementById("genero").value;
        const telefono = document.getElementById("telefono").value;
        const email = document.getElementById("email").value;
        const direccion = document.getElementById("direccion").value;
        const peso = document.getElementById("peso").value;
        const altura = document.getElementById("altura").value;
        const antecedentes = document.getElementById("antecedentes").value;
        const nombreEmergencia = document.getElementById("nombreEmergencia").value;
        const telefonoEmergencia = document.getElementById("telefonoEmergencia").value;
        const especialidad = document.getElementById("especialidad").value;
        const fechaCita = document.getElementById("fechaCita").value;
        const motivo = document.getElementById("motivo").value;

        // Crear expediente
        const expediente = `
            <div class="file-header">
                <h3>Expediente Clínico</h3>
                <p><strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>
            </div>

            <div class="file-block">
                <h4>Datos del Paciente</h4>
                <div class="file-grid">
                    <p><strong>Nombre:</strong> ${nombre} ${apellidos}</p>
                    <p><strong>Edad:</strong> ${edad}</p>
                    <p><strong>Fecha de Nacimiento:</strong> ${fechaNacimiento}</p>
                    <p><strong>Género:</strong> ${genero}</p>
                    <p><strong>Teléfono:</strong> ${telefono}</p>
                    <p><strong>Correo:</strong> ${email}</p>
                    <p><strong>Dirección:</strong> ${direccion}</p>
                </div>
            </div>

            <div class="file-block">
                <h4>Historial Médico</h4>
                <p><strong>Peso:</strong> ${peso} kg</p>
                <p><strong>Altura:</strong> ${altura} cm</p>
                <p><strong>Antecedentes:</strong> ${antecedentes}</p>
            </div>

            <div class="file-block">
                <h4>Contacto de Emergencia</h4>
                <p><strong>Nombre:</strong> ${nombreEmergencia}</p>
                <p><strong>Teléfono:</strong> ${telefonoEmergencia}</p>
            </div>

            <div class="file-block">
                <h4>Consulta Médica</h4>
                <p><strong>Especialidad:</strong> ${especialidad}</p>
                <p><strong>Fecha:</strong> ${fechaCita}</p>
                <p><strong>Motivo:</strong> ${motivo}</p>
            </div>
        `;

        output.innerHTML = expediente;
    });

});

// FUNCIÓN IMPRIMIR
function imprimirExpediente(){
    window.print();
}