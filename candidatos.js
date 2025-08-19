const usuarios = [
  { nombre: "Juan", habilidades: ["javascript", "react"] },
  { nombre: "María", habilidades: ["typescript", "react", "next.js"] },
  { nombre: "Lucas", habilidades: [] },
  { nombre: "Ana", habilidades: ["inglés", "javascript"] },
  { nombre: "Sofía", habilidades: ["typescript", "react"] },
  { nombre: "Martín", habilidades: ["react", "next.js"] },
  { nombre: "Julián", habilidades: ["javascript", "typescript"] },
  { nombre: "Lucía", habilidades: ["inglés", "react"] },
  { nombre: "Ezequiel", habilidades: ["typescript", "react"] },
];

const aviso = {
  compania: "TechFlow",
  texto:
    "Buscamos desarrolladores para unirse a nuestra startup de tecnología innovadora.",
  requisitos: ["typescript", "react"],
};

const candidatos = [];

for (const index in usuarios) {
  const usuario = usuarios[index];
  
  let cumpleTodosLosRequisitos = true; // Asumimos que cumple

  for (const requisito of aviso.requisitos) {
    let encontreHabilidad = false; // Iniciamos como false para cada requisito

    for (const habilidad of usuario.habilidades) {
        if (habilidad === requisito) {
            encontreHabilidad = true; // Encontré el requisito
            break; // Salgo del bucle de habilidades
        }
    }

    if (!encontreHabilidad) {
        cumpleTodosLosRequisitos = false; // No cumple con este requisito
        break; // Salgo del bucle de requisitos
    }
  }

  if (cumpleTodosLosRequisitos) {
    candidatos.push(usuario); // Agrego al usuario al array de candidatos
  }
}

console.log(candidatos);