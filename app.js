
// ==========================================
// PROYECTO INTEGRADOR - ÓPTICA CLAUSNER
// MOTOR LÓGICO DE GESTIÓN DE TURNOS
// ==========================================

// 1. DATOS DEL NEGOCIO

const nombreNegocio = "Óptica Clausner";

// Precios fijos de los servicios
const precioAsesoramiento = 15000;
const precioLentesContacto = 20000;
const precioControlVisual = 30000;

// 2. DATOS DE LA RESERVA

let nombreCliente = "Sebastian Diaz";
let telefonoCliente = "1144578909";
let fechaTurno = "14/12/2026";
let horaTurno = "16:00";

let opcionServicio = 3;
let servicioSeleccionado = "";
let precioBase = 0;
let duracionMinutos = 0;
let servicioValido = true;

// Datos de disponibilidad y descuentos
let cupoDisponible = 1;
let agendaAbierta = true;
let esClienteVIP = false;
let codigoCupon = "PROMO20";

let turnoConfirmado = false;
let descuento = 0;
let montoDescuento = 0;
let precioFinal = 0;

// ==========================================
// 3. SELECCIÓN Y VALIDACIÓN DEL SERVICIO
// ==========================================

if (opcionServicio === 1) {
    servicioSeleccionado = "Asesoramiento para elegir anteojos";
    precioBase = precioAsesoramiento;
    duracionMinutos = 30;

} else if (opcionServicio === 2) {
    servicioSeleccionado = "Consulta sobre lentes de contacto";
    precioBase = precioLentesContacto;
    duracionMinutos = 60;

} else if (opcionServicio === 3) {
    servicioSeleccionado = "Control visual";
    precioBase = precioControlVisual;
    duracionMinutos = 30;

} else {
    servicioValido = false;
    console.log("Error: el servicio seleccionado no existe.");
}

// ==========================================
// 4. VALIDACIÓN DE DISPONIBILIDAD
// ==========================================

if (servicioValido === true && cupoDisponible > 0 && agendaAbierta === true) {

    turnoConfirmado = true;
    cupoDisponible--;

    console.log("Reserva autorizada.");

} else {

    console.log("La reserva no pudo ser confirmada.");

    if (servicioValido === false) {
        console.log("Motivo: servicio no válido.");
    } else if (cupoDisponible <= 0) {
        console.log("Motivo: no hay cupos disponibles.");
    } else if (agendaAbierta === false) {
        console.log("Motivo: la agenda está cerrada.");
    }
}

// ==========================================
// 5. CÁLCULO DE DESCUENTOS
// ==========================================

if (turnoConfirmado === true) {

    if (esClienteVIP === true || codigoCupon === "PROMO20") {
        descuento = 0.20;
        console.log("Se aplicó un descuento del 20%.");
    } else {
        descuento = 0;
        console.log("El cliente no tiene descuentos.");
    }

    // Calculamos el importe descontado
    montoDescuento = precioBase * descuento;

    // Calculamos el precio final
    precioFinal = precioBase - montoDescuento;
}

// ==========================================
// 6. RESUMEN Y CONFIRMACIÓN DEL TURNO
// ==========================================

if (turnoConfirmado === true) {

    console.log("================================");
    console.log("RESUMEN DE TURNOS: " + nombreNegocio);
    console.log("================================");

    console.log("Cliente: " + nombreCliente);
    console.log("Teléfono: " + telefonoCliente);
    console.log("Fecha del turno: " + fechaTurno);
    console.log("Horario: " + horaTurno);
    console.log("Servicio: " + servicioSeleccionado);
    console.log("Duración: " + duracionMinutos + " minutos");

    console.log("Precio original: $" + precioBase);
    console.log("Descuento aplicado: $" + montoDescuento);
    console.log("Total a pagar: $" + precioFinal);

    console.log("Cupos restantes: " + cupoDisponible);

    console.log("================================");
    console.log("¡Reserva confirmada con éxito!");

} else {

    console.log("================================");
    console.log("TURNO NO DISPONIBLE");
    console.log("Seleccione otra fecha u horario.");
    console.log("================================");
}
