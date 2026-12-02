"use strict"
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

//Configuracion congelada con el IVA y la moneda
const configuracion = Object.freeze({
    iva : 0.21,
    moneda : {
        codigo : "EUR"
    }
});

//Datos del emisor
const nombre = "Super Gym";
const cif = "A00000000";
const ciudad = "Jaen";
const datosEmisor = {nombre, cif, ciudad}

//Objeto factura
const factura = {
    numero : "F-2026-0001",
    fecha : "2-12-2026",
    socio : {
        numeroSocio : "0001",
        tarifa : "completa"
    },
    datosEmisor,
    concepto : "Cuota mensual",
    meses : 1,
    precioUnitario : 35,
    pagada : false
};

// Consultar propiedades: con punto o con corchetes.
console.log(factura.numero);
console.log(factura["fecha"]);
console.log(factura.socio.tarifa);

//Cambia el valor de una propiedad, añade una nueva y elimina otra
factura.numero = "F-2026-0002"; //Cambiar
factura.formaPago = "Tarjeta"; //Añadir
delete factura.pagada; //Eliminar

//Mostrar
const importe = factura.meses * factura.precioUnitario;

pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
  Numero: factura.numero,
  Fecha: factura.fecha,
  Socio: factura.socio.numeroSocio,
  Tarifa: factura.socio.tarifa,
  NombreEmisor: factura.datosEmisor.nombre,
  Cif: factura.datosEmisor.cif,
  Ciudad: factura.datosEmisor.ciudad,
  Meses: factura.meses,
  "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda.codigo}`, // Clave con espacio: va entre comillas
  Importe: `${importe} ${configuracion.moneda.codigo}`
});