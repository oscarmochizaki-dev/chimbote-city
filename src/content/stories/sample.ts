import bayImage from "../../../public/images/dev-sample-bay.jpg";
import type { Story } from "./types";

// DEVELOPMENT FIXTURE: placeholder text and image, not real content.
// Replace with the record and cleared photo Oscar provides.
export const sample: Story = {
  id: "bay-002", // ID for each story 
  image: bayImage,
  photoCredit: "Sample",
  contributor: "Sample contributor",
  place: "Bahía de Chimbote",
  isDevSample: true,
  text: {
    es: {
      slug: "sample",
      title: "Página de muestra",
      intro: "Introducción de muestra",
      body: [
        "Texto de ejemplo para desarrollo. Aquí irá el relato del colaborador.",
        "Segundo párrafo de ejemplo para probar el espaciado y la lectura en móvil.",
      ],
      alt: "Imagen de muestra en gris con el texto 'Development sample'",
      
    },
    en: {
      slug: "the-pier",
      title: "Sample Page",
      intro: "Sample intro",
      body: [
        "sample body paragraphs.",
        "A second sample paragraph.",
      ],
      alt: "Gray sample image with the text 'Development sample'",
      
    },
  },
};