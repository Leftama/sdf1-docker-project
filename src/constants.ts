/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "¿Qué es una imagen Docker?",
    options: [
      "Una fotografía del servidor",
      "Una plantilla inmutable de solo lectura para crear contenedores",
      "Un archivo de configuración de red",
      "Una máquina virtual ligera"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    text: "¿Por qué los contenedores son más ligeros que las máquinas virtuales?",
    options: [
      "Porque no tienen archivos",
      "Porque comparten el kernel del sistema operativo anfitrión",
      "Porque usan menos electricidad",
      "Porque son más pequeños físicamente"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    text: "Menciona dos beneficios de utilizar Docker en DevOps.",
    options: [
      "Consistencia entre entornos y portabilidad",
      "Mayor costo y complejidad",
      "Lentitud en el despliegue y aislamiento",
      "Dependencia del hardware y seguridad"
    ],
    correctAnswer: 0
  },
  {
    id: 4,
    text: "¿Qué problema resuelve el aislamiento de dependencias?",
    options: [
      "El exceso de velocidad en la red",
      "Conflictos entre versiones de software en el mismo servidor",
      "La falta de espacio en disco",
      "El sobrecalentamiento del CPU"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    text: "¿Qué componente ejecuta los contenedores?",
    options: [
      "Hypervisor",
      "Docker Engine",
      "BIOS",
      "Navegador Web"
    ],
    correctAnswer: 1
  }
];
