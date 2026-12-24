/** Ejemplos ilustrativos asociados a los ordinales de site.problema. */
export const casos = {
  "01": {
    nombre: "Inventario", icono: "inventario", ejemplo: "Una salida de almacén",
    hoy: ["Anotas la salida en el cuaderno.", "Buscas las entradas y salidas anteriores.", "Cuentas las piezas para verificar el saldo."],
    despues: ["Registras la salida en el sistema.", "Se actualizan las existencias.", "Tu equipo consulta el saldo actual."],
  },
  "02": {
    nombre: "Reportes", icono: "reportes", ejemplo: "El cierre de mes",
    hoy: ["Reúnes los cortes y las facturas.", "Capturas los importes en una hoja.", "Revisas las sumas antes de compartirlas."],
    despues: ["Los movimientos ya están registrados.", "Eliges el mes que quieres consultar.", "Descargas el reporte para tu contador."],
  },
  "03": {
    nombre: "Tareas repetitivas", icono: "tareas", ejemplo: "Un pedido por correo",
    hoy: ["Abres el correo y lees el pedido.", "Copias los datos al sistema.", "Escribes al almacén para que lo prepare."],
    despues: ["El correo activa el proceso.", "Se extraen los datos y se crea el pedido.", "El almacén recibe el aviso."],
  },
  "04": {
    nombre: "Permisos", icono: "garantia", ejemplo: "Un cambio de precio",
    hoy: ["Todo el equipo tiene el mismo acceso.", "Cualquiera puede modificar el precio.", "No sabes quién hizo el último cambio."],
    despues: ["Asignas permisos según el puesto.", "Solo el personal autorizado edita precios.", "Puedes consultar quién hizo el cambio."],
  },
  "05": {
    nombre: "Presencia web", icono: "web", ejemplo: "Una consulta de un cliente",
    hoy: ["Te preguntan qué productos vendes.", "Buscas las fotos en tus redes.", "Envías los detalles uno por uno."],
    despues: ["Compartes el enlace de tu sitio.", "El cliente explora lo que ofreces.", "Te escribe desde la página."],
  },
} as const;
