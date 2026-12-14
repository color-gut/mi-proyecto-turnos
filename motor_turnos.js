// ==========================================
// PROYECTO INTEGRADOR - ÓPTICA CLAUSNER//
// MOTOR DE DATOS Y DECISIONES//
// ==========================================

//1. Diccionario de datos de la Óptica:

const nombreNegocio = "Óptica Clausner";

let nombreCliente = "Sebastian Diaz";
let telefonoCliente = "1144578909";
let fechaTurno = "14/12/2026";
let horaTurno = "16:00";

// SELECCIÓN DEL SERVICIO

let opcionServicio = 3;
let servicioSeleccionado = "";
let precioBase = 0;
let duracionMinutos = 0;
let servicioValido = true;

switch (opcionServicio) {
    case 1:
        servicioSeleccionado = "Asesoramiento para elegir anteojos";
        precioBase = 15000;
        duracionMinutos = 30;
        break;

    case 2:
        servicioSeleccionado = "Consulta sobre lentes de contacto";
        precioBase = 20000;
        duracionMinutos = 60;
        break;

    case 3:
        servicioSeleccionado = "Control visual";
        precioBase = 30000;
        duracionMinutos = 30;
        break;

    default:
        servicioValido = false;
        console.log("Servicio no válido");
}
let cupoDisponible = 0;
let esClienteVIP = true;
let codigoCupon = "PROMO20";
let agendaAbierta = true;
let turnoConfirmado = false;
let descuento = 0;

// REGLA 1: AUTORIZACIÓN DE RESERVA
// Si hay cupos disponibles y la agenda está abierta,
// se autoriza la reserva y se descuenta un cupo.
// De lo contrario, se rechaza la solicitud.

if (cupoDisponible > 0 && agendaAbierta === true && servicioValido === true ) {
    turnoConfirmado = true;
    cupoDisponible--;
    console.log("Reserva autorizada");
    }
    else {
        console.log("Reserva rechazada por falta de disponibilidad")
    }

// REGLA 2: CÁLCULO DE DESCUENTOS
// Si el cliente es VIP o ingresa el cupón PROMO20,
// se aplica un descuento del 20% sobre el precio base.
// De lo contrario, se mantiene el precio original.

if (turnoConfirmado === true) {
    descuento = 0;

if (esClienteVIP === true || codigoCupon === "PROMO20" ){
    descuento = 0.20;
} else{
    console.log("El cliente no tiene descuentos");
}

let montoDescuento = precioBase * descuento;
let precioFinal = precioBase - montoDescuento;


console.log("================================");
console.log(`RESUMEN DE TURNOS: ${nombreNegocio}`);
console.log("================================");
console.log(`Cliente: ${nombreCliente}`);
console.log(`Fecha del turno: ${fechaTurno}`);
console.log(`Horario: ${horaTurno}`);
console.log(`Duración: ${duracionMinutos} minutos`);
console.log(`Servicio: ${servicioSeleccionado}`);
console.log(`Teléfono: ${telefonoCliente}`);
console.log(`Precio original: $${precioBase}`);
console.log(`Descuento aplicado: $${montoDescuento}`);
console.log(`Total a pagar: $${precioFinal}`);
console.log(`Cupos restantes: ${cupoDisponible}`);

}
