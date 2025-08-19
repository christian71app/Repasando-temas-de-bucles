const formularioDeEnvio = {
  direccion: "Av. Siempreviva 742",
  nombre: "Juan Pérez",
  ciudad: "",
  codigoPostal: null,
  telefono: "123-456-789",
};

const camposVacios = [];
let indiceCamposVacios = 0;


for (let key in formularioDeEnvio) {
  // recorré todas las propiedades  
  // del form de envio y guarda los nombres de las propiedades faltantes
  if (!formularioDeEnvio[key]) {
    camposVacios[indiceCamposVacios]= key;
    indiceCamposVacios++;
    // camposVacios.push(key); // agrego el nombre del campo vacío, es otra opción
  } 
}

// Mostrar el resultado
if (camposVacios.length > 0) {
  console.log(
    "Los siguientes campos están vacíos o son inválidos:",
    camposVacios
  );
} else {
  console.log("Todos los campos están completos.");
}