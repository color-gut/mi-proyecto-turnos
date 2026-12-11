Algoritmo GestionReservaTurno // abre el código
// A) Declaración e Inicialización de variable Óptica Clausner:
Definir nombreCliente, telefonoCliente como texto
Definir fechaTurno, horaTurno como texto
Definir servicioSeleccionado como entero
Definir codigoCupon como texto
Definir precioBase, descuento, precioFinal como real
Definir duracionMinutos, cupoDisponible como entero 
Definir esClienteVIP, turnoConfirmado como lógico // booleano
Inicialización de variables: 
cupoDisponible <- 1
esClienteVIP <- Falso

B) captura de datos de entrada:
Escribir “===OPTICA CLAUSNER===”
Escribir “PLATAFORMA DE RESERVA DE TURNOS”
escribir “Ingrese su nombre y apellido”
Leer nombreCliente

Escribir “ingrese su teléfono” 
Leer telefonoCliente

Escribir “Seleccione el servicio deseado:”
Escribir “1. Asesoramiento para elegir anteojos - $15000”
Escribir “2. Consulta sobre lentes de contacto - $20000”
Escribir “3. Control visual - $30000”
Leer servicioSeleccionado
Escribir “ingrese la fecha deseada (DIA/MES/AÑO)”
Leer fechaTurno
Escribir “Ingrese el horario deseado (hora:minuto)”
Leer horaTurno

Escribir “Ingrese el código del cupón” (o escriba no tengo cupón)
Leer codigoCupon

C) Validación de Disponibilidad en Agenda:
Escribir “Consultando disponibilidad en la agenda…”
Consultar disponibilidad para fechaTurno y horaTurno
Obtener cupoDisponible
Si cupoDisponible > 0 entonces
Escribir “¡Hay cupo disponible!”
turnoConfirmado <- Verdadero
SINO
	Escribir “No hay cupo”
turnoConfirmado <- Falso

FinSi

D) Evaluación de descuento con operadores lógicos (O):
Si (codigoCupon == “PROMO20”) O (esClienteVIP == Verdadero) Entonces
Descuento <- precioBase * 0.20
Escribir “¡Se ha aplicado un 20% de descuento a tu reserva!”
Sino
	Descuento <- 0
Escribir “No tiene descuento aplicado sobre su reserva”
FinSI
E) Calculo precioFinal:
precioFinal <- precioBase – descuento

F) Confirmación y Registro de salida
SI turnoConfirmado == Verdadero entonces:
Escribir ¡Guardando reserva en base de datos!

Guardar nombreCliente, telefonoCliente, servicioSeleccionado, fechaTurno, horaTurno, precioBase, descuento, precioFinal, duracionMinutos y turnoConfirmado
Escribir “===================================”
Escribir “¡Reserva Confirmada con Éxito!”
Escribir “Cliente: ”, nombreCliente
Escribir “Teléfono: ”, telefonoCliente
Escribir “Servicio: ”, servicioSeleccionado
Escribir “Horario: ”, horaTurno
Escribir “Fecha: ”, fechaTurno
Escribir “precio base: $ ”,precioBase
Escribir “Descuento: $”, descuento
Escribir “Total a pagar: $”, precioFinal
Escribir “===================================”
Sino
Escribir “===================================”
Escribir “HORARIO NO DISPONIBLE”
Escribir “Seleccione otra fecha u horario”
Escribir” ===================================”
FINSI
FinAlgoritmo

