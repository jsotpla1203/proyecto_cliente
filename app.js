"use strict"
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================

//Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

//Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

//Configuracion congelada con el IVA y la moneda
const configuracion = Object.freeze({
    iva : 0.21,
    descuento : 0.10,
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

//Consultar propiedades: con punto o con corchetes.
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

//Mostrar el duplicado en la página (#oferta).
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

// -----------------------------------------------------------------------------
// 1.3 · Métodos y this
// Reto: calcular la base, el IVA y el total con métodos y conectar el botón
// «Recalcular total» sin que el método pierda su objeto.
// -----------------------------------------------------------------------------

//this será el objeto desde el que se llame al método.
const operaciones = {
  calcularBase() {
    return this.meses * this.precioUnitario;
  },
  calcularIva() {
    return this.calcularBase() * configuracion.iva;
  },
  calcularDescuento() {
    if(this.socio.tarifa === "mañanas"){
        return this.calcularIva() * configuracion.descuento;
    }else{
        return 0;
    }
  },
  calcularTotal() {
    return (this.calcularBase() + this.calcularIva() - this.calcularDescuento());
  }
};

//Asignamos las MISMAS funciones a las dos facturas.
//Se añaden después de duplicar porque structuredClone() no copia funciones.
factura.calcularBase = operaciones.calcularBase;
factura.calcularIva = operaciones.calcularIva;
factura.calcularDescuento = operaciones.calcularDescuento;
factura.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularDescuento = operaciones.calcularDescuento;
duplicado.calcularTotal = operaciones.calcularTotal;

console.log(factura.calcularTotal()); 
console.log(duplicado.calcularTotal());

//Si guardamos el método en una variable, se pierde el objeto:
//const calcular = factura.calcularTotal;

//Se comenta porque mas tarde hacemos una funcion mejor para pintar las facturas

//Pintar las dos fichas. Lo agrupamos en una función para repetirlo al pulsar el botón.
// function pintarFacturas() {
//   pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
//     Numero: factura.numero,
//     Fecha: factura.fecha,
//     Socio: factura.socio.numeroSocio,
//     Tarifa: factura.socio.tarifa,
//     NombreEmisor: factura.datosEmisor.nombre,
//     Cif: factura.datosEmisor.cif,
//     Ciudad: factura.datosEmisor.ciudad,
//     Meses: factura.meses,
//     "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda.codigo}`,
//     Base: `${factura.calcularBase()} ${configuracion.moneda.codigo}`,
//     IVA: `${factura.calcularIva()} ${configuracion.moneda.codigo}`,
//     Descuento: `${factura.calcularDescuento()} ${configuracion.moneda.codigo}`,
//     Total: `${factura.calcularTotal()} ${configuracion.moneda.codigo}`,
//     Domiciliacion: factura.cliente?.domiciliacion?.iban ?? "Sin indicar"
//   });

//   pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
//     Numero: duplicado.numero,
//     Fecha: duplicado.fecha,
//     Socio: duplicado.socio.numeroSocio,
//     Tarifa: duplicado.socio.tarifa,
//     NombreEmisor: duplicado.datosEmisor.nombre,
//     Cif: duplicado.datosEmisor.cif,
//     Ciudad: duplicado.datosEmisor.ciudad,
//     Meses: duplicado.meses,
//     "Precio unitario": `${duplicado.precioUnitario} ${configuracion.moneda.codigo}`,
//     Base: `${duplicado.calcularBase()} ${configuracion.moneda.codigo}`,
//     IVA: `${duplicado.calcularIva()} ${configuracion.moneda.codigo}`,
//     Descuento: `${duplicado.calcularDescuento()} ${configuracion.moneda.codigo}`,
//     Total: `${duplicado.calcularTotal()} ${configuracion.moneda.codigo}`,
//     Domiciliacion: duplicado.cliente?.domiciliacion?.iban ?? "Sin indicar"
//   });
// }

pintarFacturas();

//Botón «Recalcular total»: añade una unidad y vuelve a calcular.
const botonRecalcular = document.querySelector("#recalcular");

//botonRecalcular.addEventListener("click", factura.calcularTotal);
//El navegador llama a la función con this = el botón, que no tiene calcularBase():
//TypeError: this.calcularBase is not a function.

//La función flecha mantiene la llamada factura.calcularTotal(): this es factura.
botonRecalcular.addEventListener("click", () => {
  factura.meses += 1;
  pintarFacturas();
  mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda.codigo}`);
});


// -----------------------------------------------------------------------------
// 1.4 · Encadenamiento opcional ?.
// Reto: mostrar la ficha aunque falten datos opcionales del cliente
// (dirección de envío o teléfono), con «Sin indicar» donde falte un dato.
// -----------------------------------------------------------------------------

// La factura principal no tiene dirección ni teléfono.
//console.log(factura.socio.domiciliacion.iban);
console.log(factura.socio.domiciliacion?.iban ?? "Pago en recepción"); // Sin indicar

// Al duplicado le añadimos una domiciliacion (solo a la copia).
duplicado.cliente = { domiciliacion : {iban : "ES"} };
console.log(duplicado.cliente?.domiciliacion?.iban ?? "Sin indicar"); // Málaga

// Métodos opcionales: solo se llaman si existen.
factura.enviarPorEmail?.(); // No existe: no se llama y no hay error.

pintarFacturas();

// -----------------------------------------------------------------------------
// 1.5 · Desestructuración
// Reto: sustituir el pintado repetido por una función reutilizable que extraiga
// de cada factura solo los datos que necesita.
// -----------------------------------------------------------------------------

// Desestructurar un objeto: se seleccionan las propiedades por su nombre.
const { numeroSocio, tarifa = "completa" } = factura;
console.log(numeroSocio, tarifa);

// Renombrar y dar un valor predeterminado (solo se usa si el dato es undefined).
const { numero: numeroSocioDuplicado, tarifaDuplicada = "mañanas" } = duplicado;
console.log(numeroSocioDuplicado, tarifaDuplicada);


// Calcular los totales de una factura y devolverlos agrupados en un objeto.
function calcularTotales(unaFactura) {
  return {
    base: unaFactura.calcularBase(),
    iva: unaFactura.calcularIva(),
    total: unaFactura.calcularTotal()
  };
}


// Desestructurar parámetros: la función recibe objetos y extrae lo que necesita.
function pintarResumen(selector, {
  numero,
  fecha,
  meses,
  socio: { numeroSocio, tarifa = "completa" }
}, { base, iva, total }) {

  // Desestructurar un array: se selecciona por posición.
  const [anio, mes, dia] = fecha.split("-");
  const { moneda } = configuracion;
  console.log(12);
  console.log(moneda.codigo);
    pintarFicha(selector, `Factura ${numero}`, {
    Fecha: `${dia}/${mes}/${anio}`,
    numero: `${numero}`,
    meses: meses,
    Socio: `${numeroSocio} Tarifa: (${tarifa})`,
    Base: `${base} ${moneda.codigo}`,
    IVA: `${iva} ${moneda.codigo}`,
    Total: `${total} ${moneda.codigo}`
  });
}

// Nueva versión de pintarFacturas(): ahora es la misma función para las dos fichas.
function pintarFacturas() {
  pintarResumen("#ficha-principal", factura, calcularTotales(factura));
  pintarResumen("#oferta", duplicado, calcularTotales(duplicado));
}

pintarFacturas();
