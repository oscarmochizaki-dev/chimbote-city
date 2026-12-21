import bayImage from "../../../public/images/dev-sample-bay.jpg";
import type { Story } from "./types";

// DEVELOPMENT FIXTURE: placeholder text and image, not real content.
// Replace with the record and cleared photo Oscar provides.
export const laBahia: Story = {
  id: "bay-001",
  image: bayImage,
  photoCredit: "Sample",
  contributor: "Sample contributor",
  place: "Bahía de Chimbote",
  isDevSample: true,
  text: {
    es: {
      slug: "la-bahia",
      title: "La bahía de mis abuelos",
      intro: "Un recuerdo de las mañanas en el muelle.",
      body: [
        "Texto de ejemplo para desarrollo. ",
        "Segundo párrafo de ejemplo para probar",
      ],
      alt: "Imagen de muestra en gris con el texto 'Development sample'",
      approxDate: "Alrededor de 1965",
    },
    en: {
      slug: "the-bay",
      title: "My grandparents' bay",
      intro: "A memory of mornings on the pier.",
      body: [
        "Sample text for development.",
        "A second sample paragraph to test",
      ],
      alt: "Gray sample image with the text 'Development sample'",
      approxDate: "Around 1965",
    },
  },
};
