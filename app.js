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

// -----------------------------------------------------------------------------
// 1.2 · Referencias y copia
// Reto: crear la factura F-2026-0002 para el mismo cliente a partir de la
// primera, sin modificar la original, y mostrarla en #oferta.
// -----------------------------------------------------------------------------

//Asigna la factura a una variable alias
const alias = factura;
console.log(alias === factura); //true

//Copia superficial
const copiaSuperficial = {...factura};
console.log(copiaSuperficial === factura); // false: objetos distintos
console.log(copiaSuperficial.socio === factura.socio); // true: ¡el socio es compartido!

//Structured Clone
const duplicado = structuredClone(factura);
duplicado.numero = "F-2027-0003";
duplicado.meses = 2;
duplicado.fecha = "1-1-2027"
duplicado.socio.tarifa = "mañanas";

console.log(factura.socio.tarifa);   // la original no cambia
console.log(duplicado.socio.tarifa); // aqui si cambia

// Mostrar el duplicado en la página (#oferta).
pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
  Numero: duplicado.numero,
  Fecha: duplicado.fecha,
  Socio: duplicado.socio.numeroSocio,
  Tarifa: duplicado.socio.tarifa,
  NombreEmisor: duplicado.datosEmisor.nombre,
  Cif: duplicado.datosEmisor.cif,
  Ciudad: duplicado.datosEmisor.ciudad,
  Meses: duplicado.meses,
  precioUnitario: `${duplicado.precioUnitario} ${configuracion.moneda.codigo}`,
  Importe: `${duplicado.meses * duplicado.precioUnitario} ${configuracion.moneda.codigo}`
});