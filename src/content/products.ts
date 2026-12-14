import type { AssetKey } from './assets';
import type { Locale } from '@/i18n/routing';

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  image: AssetKey;
  collection: "face" | "body" | "hair" | "oils" | "hammam" | "powders";
  category: Record<Locale, string>;
  name: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  description: Record<Locale, string>;
  moq: Record<Locale, string>;
  packaging: Record<Locale, string>;
  benefits: Record<Locale, string[]>;
  specs: Record<Locale, ProductSpec[]>;
};

export const PRODUCTS: Product[] = [
  {
    "slug": "organic-argan-oil",
    "image": "argan-nuts",
    "collection": "oils",
    "category": {
      "en": "Botanical oils",
      "fr": "Huiles vÃ©gÃ©tales",
      "ar": "Ø²ÙŠÙˆØª Ù†Ø¨Ø§ØªÙŠØ©",
      "es": "Aceites vegetales"
    },
    "name": {
      "en": "Argan Oil",
      "fr": "Huile dâ€™argan pour votre marque",
      "ar": "Ø²ÙŠØª Ø§Ù„Ø£Ø±ÙƒØ§Ù† Ù„Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©",
      "es": "Aceite de argÃ¡n para tu marca"
    },
    "shortDesc": {
      "en": "Plan a face, hair or body oil under your own label.",
      "fr": "PrÃ©parez une huile visage, cheveux ou corps sous votre marque.",
      "ar": "Ø®Ø·Ø· Ù„Ø²ÙŠØª Ø§Ù„ÙˆØ¬Ù‡ Ø£Ùˆ Ø§Ù„Ø´Ø¹Ø± Ø£Ùˆ Ø§Ù„Ø¬Ø³Ù… Ø¨Ø§Ø³Ù… Ø¹Ù„Ø§Ù…ØªÙƒ.",
      "es": "Planifica un aceite facial, capilar o corporal con tu marca."
    },
    "description": {
      "en": "Choose the cosmetic grade, intended application and bottle before approving a sample. Ask for the ingredient declaration, oxidation specification and any applicable organic certificate; agree the closure, fill volume and label before ordering.",
      "fr": "Choisissez le grade cosmÃ©tique, lâ€™usage et le flacon avant de valider un Ã©chantillon. Demandez la dÃ©claration des ingrÃ©dients, les critÃ¨res dâ€™oxydation et le certificat biologique applicable ; convenez de la fermeture, du volume et de lâ€™Ã©tiquette.",
      "ar": "Ø§Ø®ØªØ± Ø§Ù„Ø¯Ø±Ø¬Ø© Ø§Ù„ØªØ¬Ù…ÙŠÙ„ÙŠØ© ÙˆØ§Ù„Ø§Ø³ØªØ¹Ù…Ø§Ù„ ÙˆØ§Ù„Ø¹Ø¨ÙˆØ© Ù‚Ø¨Ù„ Ø§Ø¹ØªÙ…Ø§Ø¯ Ø§Ù„Ø¹ÙŠÙ†Ø©. Ø§Ø·Ù„Ø¨ Ø¨ÙŠØ§Ù† Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª ÙˆÙ…ÙˆØ§ØµÙØ§Øª Ø§Ù„Ø£ÙƒØ³Ø¯Ø© ÙˆØ§Ù„Ø´Ù‡Ø§Ø¯Ø© Ø§Ù„Ø¹Ø¶ÙˆÙŠØ© Ø¹Ù†Ø¯ Ø§Ù†Ø·Ø¨Ø§Ù‚Ù‡Ø§ØŒ ÙˆØ­Ø¯Ø¯ Ø§Ù„ØºØ·Ø§Ø¡ ÙˆØ§Ù„Ø­Ø¬Ù… ÙˆØ§Ù„Ù…Ù„ØµÙ‚.",
      "es": "Elige el grado cosmÃ©tico, el uso y el frasco antes de aprobar una muestra. Solicita la declaraciÃ³n de ingredientes, los criterios de oxidaciÃ³n y el certificado ecolÃ³gico aplicable; acuerda el cierre, volumen y etiqueta."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶",
      "es": "MÃ­nimo segÃºn presupuesto"
    },
    "packaging": {
      "en": "Dropper or pump bottle; size and closure subject to quotation.",
      "fr": "Flacon compte-gouttes ou pompe ; taille et fermeture sur devis.",
      "ar": "Ø¹Ø¨ÙˆØ© Ø¨Ù‚Ø·Ø§Ø±Ø© Ø£Ùˆ Ù…Ø¶Ø®Ø©Ø› Ø§Ù„Ø­Ø¬Ù… ÙˆØ§Ù„ØºØ·Ø§Ø¡ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶.",
      "es": "Frasco con gotero o bomba; tamaÃ±o y cierre segÃºn presupuesto."
    },
    "benefits": {
      "en": [
        "Choose face, hair or body positioning.",
        "Compare virgin and deodorized grades if offered.",
        "Check bottle compatibility and oxidation limits."
      ],
      "fr": [
        "DÃ©finir le positionnement visage, cheveux ou corps.",
        "Comparer les grades vierge et dÃ©sodorisÃ© si disponibles.",
        "VÃ©rifier le flacon et les limites dâ€™oxydation."
      ],
      "ar": [
        "Ø­Ø¯Ø¯ Ø§Ø³ØªØ¹Ù…Ø§Ù„ Ø§Ù„ÙˆØ¬Ù‡ Ø£Ùˆ Ø§Ù„Ø´Ø¹Ø± Ø£Ùˆ Ø§Ù„Ø¬Ø³Ù….",
        "Ù‚Ø§Ø±Ù† Ø§Ù„Ø¯Ø±Ø¬Ø© Ø§Ù„Ø¨ÙƒØ± ÙˆØ§Ù„Ù…Ù†Ø²ÙˆØ¹Ø© Ø§Ù„Ø±Ø§Ø¦Ø­Ø© Ø¥Ù† ØªÙˆÙØ±Øª.",
        "ØªØ­Ù‚Ù‚ Ù…Ù† ØªÙˆØ§ÙÙ‚ Ø§Ù„Ø¹Ø¨ÙˆØ© ÙˆØ­Ø¯ÙˆØ¯ Ø§Ù„Ø£ÙƒØ³Ø¯Ø©."
      ],
      "es": [
        "Define el uso facial, capilar o corporal.",
        "Compara grados virgen y desodorizado si existen.",
        "Comprueba la compatibilidad del frasco y la oxidaciÃ³n."
      ]
    },
    "specs": {
      "en": [
        {
          "label": "Formula / grade",
          "value": "Confirm against approved sample"
        },
        {
          "label": "Batch documents",
          "value": "Request applicable documents"
        },
        {
          "label": "Packaging / MOQ",
          "value": "Confirm in written quote"
        }
      ],
      "fr": [
        {
          "label": "Formule / grade",
          "value": "Ã€ confirmer sur Ã©chantillon validÃ©"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "Ã€ confirmer sur devis Ã©crit"
        }
      ],
      "ar": [
        {
          "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„Ø¯Ø±Ø¬Ø©",
          "value": "ØªØ¤ÙƒØ¯ Ø¨Ø§Ù„Ø¹ÙŠÙ†Ø© Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©"
        },
        {
          "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©",
          "value": "Ø§Ø·Ù„Ø¨ Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©"
        },
        {
          "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰",
          "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨"
        }
      ],
      "es": [
        {
          "label": "FÃ³rmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mÃ­nimo",
          "value": "Confirmar en presupuesto escrito"
        }
      ]
    }
  },
  {
    "slug": "prickly-pear-seed-oil",
    "image": "prickly-pear-product",
    "collection": "face",
    "category": {
      "en": "Facial skincare",
      "fr": "Soins du visage",
      "ar": "Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„ÙˆØ¬Ù‡",
      "es": "Cuidado facial"
    },
    "name": {
      "en": "Prickly pear seed oil",
      "fr": "Huile de pÃ©pins de figue de Barbarie — marque privÃ©e",
      "ar": "Ø²ÙŠØª Ø¨Ø°ÙˆØ± Ø§Ù„ØªÙŠÙ† Ø§Ù„Ø´ÙˆÙƒÙŠ Ø¨Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„Ø®Ø§ØµØ©",
      "es": "Aceite de semilla de higo chumbo"
    },
    "shortDesc": {
      "en": "Develop a premium face-oil reference with a clear ingredient identity.",
      "fr": "DÃ©veloppez une huile visage premium Ã  lâ€™identitÃ© clairement dÃ©finie.",
      "ar": "Ø·ÙˆØ± Ø²ÙŠØªØ§Ù‹ Ù…Ù…ÙŠØ²Ø§Ù‹ Ù„Ù„ÙˆØ¬Ù‡ Ø¨Ù‡ÙˆÙŠØ© Ù…ÙƒÙˆÙ†Ø§Øª ÙˆØ§Ø¶Ø­Ø©.",
      "es": "Desarrolla un aceite facial premium con identidad clara."
    },
    "description": {
      "en": "Specify whether you need pure seed oil or a finished oil blend. Before approving packaging, compare the sample, ingredient declaration, extraction method and batch analysis. Agree the actual volume and label claims for your market.",
      "fr": "PrÃ©cisez si vous souhaitez une huile de pÃ©pins pure ou un mÃ©lange fini. Comparez lâ€™Ã©chantillon, la liste dâ€™ingrÃ©dients, la mÃ©thode dâ€™extraction et lâ€™analyse du lot. Validez le volume et les allÃ©gations de lâ€™Ã©tiquette.",
      "ar": "Ø­Ø¯Ø¯ Ù…Ø§ Ø¥Ø°Ø§ ÙƒÙ†Øª ØªØ­ØªØ§Ø¬ Ø²ÙŠØª Ø§Ù„Ø¨Ø°ÙˆØ± Ø§Ù„Ø®Ø§Ù„Øµ Ø£Ùˆ Ø®Ù„ÙŠØ·Ø§Ù‹ Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹. Ù‚Ø§Ø±Ù† Ø§Ù„Ø¹ÙŠÙ†Ø© ÙˆØ¨ÙŠØ§Ù† Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª ÙˆØ·Ø±ÙŠÙ‚Ø© Ø§Ù„Ø§Ø³ØªØ®Ù„Ø§Øµ ÙˆØªØ­Ù„ÙŠÙ„ Ø§Ù„Ø¯ÙØ¹Ø©ØŒ ÙˆØ§Ø¹ØªÙ…Ø¯ Ø§Ù„Ø­Ø¬Ù… ÙˆØ§Ø¯Ø¹Ø§Ø¡Ø§Øª Ø§Ù„Ù…Ù„ØµÙ‚.",
      "es": "Aclara si necesitas aceite puro de semillas o una mezcla terminada. Compara la muestra, ingredientes, extracciÃ³n y anÃ¡lisis del lote; aprueba el volumen y las declaraciones de la etiqueta."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶",
      "es": "MÃ­nimo segÃºn presupuesto"
    },
    "packaging": {
      "en": "Small-format bottle; actual capacity and closure agreed in the brief.",
      "fr": "Petit flacon ; capacitÃ© et fermeture Ã  valider dans le cahier des charges.",
      "ar": "Ø¹Ø¨ÙˆØ© ØµØºÙŠØ±Ø©Ø› Ø§Ù„Ø³Ø¹Ø© ÙˆØ§Ù„ØºØ·Ø§Ø¡ ÙŠØ­Ø¯Ø¯Ø§Ù† ÙÙŠ Ø§Ù„Ø·Ù„Ø¨.",
      "es": "Frasco pequeÃ±o; capacidad y cierre acordados en el proyecto."
    },
    "benefits": {
      "en": [
        "Confirm seed oil rather than fruit macerate.",
        "Approve a sample and light-protective packaging.",
        "Agree claims supported by the supplied documents."
      ],
      "fr": [
        "Confirmer lâ€™huile de pÃ©pins plutÃ´t quâ€™un macÃ©rat.",
        "Valider un Ã©chantillon et un flacon protecteur.",
        "Valider les allÃ©gations documentÃ©es."
      ],
      "ar": [
        "ØªØ­Ù‚Ù‚ Ù…Ù† Ø£Ù†Ù‡ Ø²ÙŠØª Ø§Ù„Ø¨Ø°ÙˆØ± ÙˆÙ„ÙŠØ³ Ù…Ù†Ù‚ÙˆØ¹ Ø§Ù„Ø«Ù…Ø§Ø±.",
        "Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„Ø¹ÙŠÙ†Ø© ÙˆØ§Ù„Ø¹Ø¨ÙˆØ© Ø§Ù„Ø­Ø§Ù…ÙŠØ© Ù…Ù† Ø§Ù„Ø¶ÙˆØ¡.",
        "Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„Ø§Ø¯Ø¹Ø§Ø¡Ø§Øª Ø§Ù„Ù…Ø¯Ø¹ÙˆÙ…Ø© Ø¨Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚."
      ],
      "es": [
        "Confirma aceite de semillas y no macerado de fruto.",
        "Aprueba muestra y envase protector de la luz.",
        "Acuerda declaraciones respaldadas por documentos."
      ]
    },
    "specs": {
      "en": [
        {
          "label": "Formula / grade",
          "value": "Confirm against approved sample"
        },
        {
          "label": "Batch documents",
          "value": "Request applicable documents"
        },
        {
          "label": "Packaging / MOQ",
          "value": "Confirm in written quote"
        }
      ],
      "fr": [
        {
          "label": "Formule / grade",
          "value": "Ã€ confirmer sur Ã©chantillon validÃ©"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "Ã€ confirmer sur devis Ã©crit"
        }
      ],
      "ar": [
        {
          "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„Ø¯Ø±Ø¬Ø©",
          "value": "ØªØ¤ÙƒØ¯ Ø¨Ø§Ù„Ø¹ÙŠÙ†Ø© Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©"
        },
        {
          "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©",
          "value": "Ø§Ø·Ù„Ø¨ Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©"
        },
        {
          "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰",
          "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨"
        }
      ],
      "es": [
        {
          "label": "FÃ³rmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mÃ­nimo",
          "value": "Confirmar en presupuesto escrito"
        }
      ]
    }
  },
  {
    "slug": "moroccan-black-soap",
    "image": "black-soap",
    "collection": "body",
    "category": {
      "en": "Body care",
      "fr": "Soins du corps",
      "ar": "Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù…",
      "es": "Cuidado corporal"
    },
    "name": {
      "en": "Beldi black soap",
      "fr": "Savon noir beldi — marque privÃ©e",
      "ar": "Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ø¨Ù„Ø¯ÙŠ Ø¨Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„Ø®Ø§ØµØ©",
      "es": "JabÃ³n negro beldi"
    },
    "shortDesc": {
      "en": "Create a branded cleansing paste for a body-care or hammam collection.",
      "fr": "CrÃ©ez une pÃ¢te nettoyante Ã  votre marque pour le corps ou le hammam.",
      "ar": "Ø·ÙˆØ± Ù…Ø¹Ø¬ÙˆÙ† ØªÙ†Ø¸ÙŠÙ Ø¨Ø§Ø³Ù… Ø¹Ù„Ø§Ù…ØªÙƒ Ù„Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù… Ø£Ùˆ Ø§Ù„Ø­Ù…Ø§Ù….",
      "es": "Crea una pasta limpiadora de marca para cuerpo o hammam."
    },
    "description": {
      "en": "Start with the intended ritual and jar format. Request the actual formula, pH specification, scent options and stability information. Approve a sample and instructions before label printing; avoid claims that mechanical exfoliation treats medical conditions.",
      "fr": "Partez du rituel visÃ© et du format de pot. Demandez la formule, le pH, les parfums disponibles et les donnÃ©es de stabilitÃ©. Validez lâ€™Ã©chantillon et les instructions avant impression ; Ã©vitez les allÃ©gations mÃ©dicales.",
      "ar": "Ø§Ø¨Ø¯Ø£ Ø¨ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ø·Ù‚Ø³ Ø§Ù„Ù…Ù‚ØµÙˆØ¯ ÙˆØ§Ù„Ø¹Ø¨ÙˆØ©. Ø§Ø·Ù„Ø¨ Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© ÙˆÙ…ÙˆØ§ØµÙØ© Ø§Ù„Ø­Ù…ÙˆØ¶Ø© ÙˆØ§Ù„Ø±ÙˆØ§Ø¦Ø­ Ø§Ù„Ù…ØªØ§Ø­Ø© ÙˆØ§Ù„Ø«Ø¨Ø§Øª. Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„Ø¹ÙŠÙ†Ø© ÙˆØªØ¹Ù„ÙŠÙ…Ø§Øª Ø§Ù„Ø§Ø³ØªØ¹Ù…Ø§Ù„ Ù‚Ø¨Ù„ Ø§Ù„Ø·Ø¨Ø§Ø¹Ø© ÙˆØªØ¬Ù†Ø¨ Ø§Ù„Ø§Ø¯Ø¹Ø§Ø¡Ø§Øª Ø§Ù„Ø·Ø¨ÙŠØ©.",
      "es": "Parte del ritual y del formato de tarro. Solicita fÃ³rmula, pH, aromas y estabilidad. Aprueba la muestra e instrucciones antes de imprimir; evita afirmaciones mÃ©dicas."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶",
      "es": "MÃ­nimo segÃºn presupuesto"
    },
    "packaging": {
      "en": "Jar or other suitable paste container; confirm sizes and seals.",
      "fr": "Pot ou contenant pour pÃ¢te ; formats et scellÃ©s Ã  confirmer.",
      "ar": "Ø¹Ø¨ÙˆØ© Ù…Ù†Ø§Ø³Ø¨Ø© Ù„Ù„Ù…Ø¹Ø¬ÙˆÙ†Ø› Ø§Ù„Ø£Ø­Ø¬Ø§Ù… ÙˆØ§Ù„Ø£Ø®ØªØ§Ù… Ù„Ù„ØªØ£ÙƒÙŠØ¯.",
      "es": "Tarro u otro envase para pasta; confirma tamaÃ±os y sellos."
    },
    "benefits": {
      "en": [
        "Agree texture and scent before ordering.",
        "Check closure and jar compatibility.",
        "Prepare appropriate body-use instructions."
      ],
      "fr": [
        "Valider texture et parfum.",
        "VÃ©rifier le pot et sa fermeture.",
        "PrÃ©parer les instructions dâ€™usage corporel."
      ],
      "ar": [
        "Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„Ù‚ÙˆØ§Ù… ÙˆØ§Ù„Ø±Ø§Ø¦Ø­Ø©.",
        "ØªØ­Ù‚Ù‚ Ù…Ù† ØªÙˆØ§ÙÙ‚ Ø§Ù„Ø¹Ø¨ÙˆØ© ÙˆØ§Ù„ØºØ·Ø§Ø¡.",
        "Ø¬Ù‡Ø² ØªØ¹Ù„ÙŠÙ…Ø§Øª Ø§Ø³ØªØ¹Ù…Ø§Ù„ Ø§Ù„Ø¬Ø³Ù…."
      ],
      "es": [
        "Acuerda textura y aroma.",
        "Comprueba compatibilidad de tarro y cierre.",
        "Prepara instrucciones de uso corporal."
      ]
    },
    "specs": {
      "en": [
        {
          "label": "Formula / grade",
          "value": "Confirm against approved sample"
        },
        {
          "label": "Batch documents",
          "value": "Request applicable documents"
        },
        {
          "label": "Packaging / MOQ",
          "value": "Confirm in written quote"
        }
      ],
      "fr": [
        {
          "label": "Formule / grade",
          "value": "Ã€ confirmer sur Ã©chantillon validÃ©"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "Ã€ confirmer sur devis Ã©crit"
        }
      ],
      "ar": [
        {
          "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„Ø¯Ø±Ø¬Ø©",
          "value": "ØªØ¤ÙƒØ¯ Ø¨Ø§Ù„Ø¹ÙŠÙ†Ø© Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©"
        },
        {
          "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©",
          "value": "Ø§Ø·Ù„Ø¨ Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©"
        },
        {
          "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰",
          "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨"
        }
      ],
      "es": [
        {
          "label": "FÃ³rmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mÃ­nimo",
          "value": "Confirmar en presupuesto escrito"
        }
      ]
    }
  },
  {
    "slug": "atlas-ghassoul-clay",
    "image": "ghassoul-powder",
    "collection": "hammam",
    "category": {
      "en": "Hammam & spa",
      "fr": "Hammam et spa",
      "ar": "Ø§Ù„Ø­Ù…Ø§Ù… ÙˆØ§Ù„Ø³Ø¨Ø§",
      "es": "Hammam y spa"
    },
    "name": {
      "en": "Ghassoul clay for your brand",
      "fr": "Argile ghassoul pour votre marque",
      "ar": "Ø§Ù„ØºØ§Ø³ÙˆÙ„ Ù„Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©",
      "es": "Arcilla ghassoul para tu marca"
    },
    "shortDesc": {
      "en": "Plan a dry clay mask or hammam product with your own packaging.",
      "fr": "PrÃ©parez un masque dâ€™argile sÃ¨che ou un produit hammam Ã  votre marque.",
      "ar": "Ø®Ø·Ø· Ù„Ù‚Ù†Ø§Ø¹ Ø·ÙŠÙ†ÙŠ Ø¬Ø§Ù Ø£Ùˆ Ù…Ù†ØªØ¬ Ø­Ù…Ø§Ù… Ø¨Ø§Ø³Ù… Ø¹Ù„Ø§Ù…ØªÙƒ.",
      "es": "Planifica una mascarilla de arcilla seca o producto de hammam con tu marca."
    },
    "description": {
      "en": "Define the physical format and whether the customer will mix it before use. Confirm mineral identity, particle size, contaminant testing and packaging that limits moisture. A ready-mixed mask is a separate formulation and requires its own validation.",
      "fr": "DÃ©finissez le format et si le client doit le mÃ©langer avant usage. Confirmez lâ€™identitÃ© minÃ©rale, la granulomÃ©trie, les contaminants et la protection contre lâ€™humiditÃ©. Un masque prÃªt Ã  lâ€™emploi est une formule distincte Ã  valider.",
      "ar": "Ø­Ø¯Ø¯ Ø§Ù„Ø´ÙƒÙ„ ÙˆÙ…Ø§ Ø¥Ø°Ø§ ÙƒØ§Ù† Ø§Ù„Ù…Ø³ØªØ®Ø¯Ù… Ø³ÙŠØ®Ù„Ø·Ù‡ Ù‚Ø¨Ù„ Ø§Ù„Ø§Ø³ØªØ¹Ù…Ø§Ù„. ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ù…Ø¹Ø¯Ù†ÙŠØ© ÙˆØ§Ù„Ù†Ø¹ÙˆÙ…Ø© ÙˆØ§Ø®ØªØ¨Ø§Ø±Ø§Øª Ø§Ù„Ù…Ù„ÙˆØ«Ø§Øª ÙˆØ§Ù„Ø­Ù…Ø§ÙŠØ© Ù…Ù† Ø§Ù„Ø±Ø·ÙˆØ¨Ø©. Ø§Ù„Ù‚Ù†Ø§Ø¹ Ø§Ù„Ø¬Ø§Ù‡Ø² ØªØ±ÙƒÙŠØ¨Ø© Ù…Ø³ØªÙ‚Ù„Ø© ØªØ­ØªØ§Ø¬ Ø§Ø¹ØªÙ…Ø§Ø¯Ø§Ù‹ Ø®Ø§ØµØ§Ù‹.",
      "es": "Define el formato y si el cliente lo mezclarÃ¡ antes de usar. Confirma identidad mineral, tamaÃ±o de partÃ­cula, contaminantes y protecciÃ³n de humedad. Una mascarilla preparada requiere validaciÃ³n propia."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶",
      "es": "MÃ­nimo segÃºn presupuesto"
    },
    "packaging": {
      "en": "Pouch or jar for dry material; actual packaging confirmed in quote.",
      "fr": "Sachet ou pot pour matiÃ¨re sÃ¨che ; emballage confirmÃ© sur devis.",
      "ar": "ÙƒÙŠØ³ Ø£Ùˆ Ø¹Ø¨ÙˆØ© Ù„Ù„Ù…Ø§Ø¯Ø© Ø§Ù„Ø¬Ø§ÙØ©Ø› Ø§Ù„ØªØºÙ„ÙŠÙ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶.",
      "es": "Bolsa o tarro para material seco; envase confirmado en presupuesto."
    },
    "benefits": {
      "en": [
        "Confirm powder or pieces if offered.",
        "Specify dry or ready-to-use format.",
        "Approve moisture protection and preparation instructions."
      ],
      "fr": [
        "Confirmer poudre ou morceaux si disponibles.",
        "PrÃ©ciser sec ou prÃªt Ã  lâ€™emploi.",
        "Valider protection contre lâ€™humiditÃ© et prÃ©paration."
      ],
      "ar": [
        "ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ù…Ø³Ø­ÙˆÙ‚ Ø£Ùˆ Ø§Ù„Ù‚Ø·Ø¹ Ø¥Ù† ØªÙˆÙØ±Øª.",
        "Ø­Ø¯Ø¯ Ø§Ù„Ø¬Ø§Ù Ø£Ùˆ Ø§Ù„Ø¬Ø§Ù‡Ø² Ù„Ù„Ø§Ø³ØªØ¹Ù…Ø§Ù„.",
        "Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„Ø­Ù…Ø§ÙŠØ© Ù…Ù† Ø§Ù„Ø±Ø·ÙˆØ¨Ø© ÙˆØ·Ø±ÙŠÙ‚Ø© Ø§Ù„ØªØ­Ø¶ÙŠØ±."
      ],
      "es": [
        "Confirma polvo o piezas si existen.",
        "Define formato seco o listo para usar.",
        "Aprueba protecciÃ³n de humedad y preparaciÃ³n."
      ]
    },
    "specs": {
      "en": [
        {
          "label": "Formula / grade",
          "value": "Confirm against approved sample"
        },
        {
          "label": "Batch documents",
          "value": "Request applicable documents"
        },
        {
          "label": "Packaging / MOQ",
          "value": "Confirm in written quote"
        }
      ],
      "fr": [
        {
          "label": "Formule / grade",
          "value": "Ã€ confirmer sur Ã©chantillon validÃ©"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "Ã€ confirmer sur devis Ã©crit"
        }
      ],
      "ar": [
        {
          "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„Ø¯Ø±Ø¬Ø©",
          "value": "ØªØ¤ÙƒØ¯ Ø¨Ø§Ù„Ø¹ÙŠÙ†Ø© Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©"
        },
        {
          "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©",
          "value": "Ø§Ø·Ù„Ø¨ Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©"
        },
        {
          "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰",
          "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨"
        }
      ],
      "es": [
        {
          "label": "FÃ³rmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mÃ­nimo",
          "value": "Confirmar en presupuesto escrito"
        }
      ]
    }
  },
  {
    "slug": "damask-rose-water",
    "image": "rose-petals",
    "collection": "face",
    "category": {
      "en": "Facial skincare",
      "fr": "Soins du visage",
      "ar": "Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„ÙˆØ¬Ù‡",
      "es": "Cuidado facial"
    },
    "name": {
      "en": "Damask rose water",
      "fr": "Eau de rose de Damas — marque privÃ©e",
      "ar": "Ù…Ø§Ø¡ Ø§Ù„ÙˆØ±Ø¯ Ø§Ù„Ø¯Ù…Ø´Ù‚ÙŠ Ø¨Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„Ø®Ø§ØµØ©",
      "es": "Agua de rosa de Damas"
    },
    "shortDesc": {
      "en": "Develop a floral-water reference for a skincare collection.",
      "fr": "DÃ©veloppez une eau florale pour une gamme de soins.",
      "ar": "Ø·ÙˆØ± Ù…Ù†ØªØ¬ Ù…Ø§Ø¡ Ø²Ù‡Ø±ÙŠ Ù„Ù…Ø¬Ù…ÙˆØ¹Ø© Ø§Ù„Ø¹Ù†Ø§ÙŠØ©.",
      "es": "Desarrolla un agua floral para una lÃ­nea de cuidado."
    },
    "description": {
      "en": "Specify whether you want a single hydrosol or a formulated mist. Confirm ingredient identity, preservation system, microbiological specifications and spray compatibility. Agree the intended use and storage instructions before approving the label.",
      "fr": "PrÃ©cisez hydrolat seul ou brume formulÃ©e. Confirmez lâ€™identitÃ©, le systÃ¨me de conservation, les spÃ©cifications microbiologiques et la compatibilitÃ© du spray. Validez lâ€™usage et le stockage avant lâ€™Ã©tiquette.",
      "ar": "Ø­Ø¯Ø¯ Ù‡Ù„ ØªØ±ÙŠØ¯ Ù…Ø§Ø¡Ù‹ Ù…Ù‚Ø·Ø±Ø§Ù‹ Ù…Ù†ÙØ±Ø¯Ø§Ù‹ Ø£Ù… Ø±Ø°Ø§Ø°Ø§Ù‹ Ù…Ø±ÙƒØ¨Ø§Ù‹. ØªØ­Ù‚Ù‚ Ù…Ù† Ù‡ÙˆÙŠØ© Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª ÙˆÙ†Ø¸Ø§Ù… Ø§Ù„Ø­ÙØ¸ ÙˆØ§Ù„Ù…ÙˆØ§ØµÙØ§Øª Ø§Ù„Ù…ÙŠÙƒØ±ÙˆØ¨ÙŠÙˆÙ„ÙˆØ¬ÙŠØ© ÙˆØªÙˆØ§ÙÙ‚ Ø§Ù„Ø¨Ø®Ø§Ø®. Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„Ø§Ø³ØªØ¹Ù…Ø§Ù„ ÙˆØ§Ù„ØªØ®Ø²ÙŠÙ† Ù‚Ø¨Ù„ Ø§Ù„Ù…Ù„ØµÙ‚.",
      "es": "Aclara si quieres hidrolato solo o bruma formulada. Confirma identidad, conservaciÃ³n, especificaciones microbiolÃ³gicas y compatibilidad del pulverizador. Aprueba uso y almacenamiento antes de etiquetar."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶",
      "es": "MÃ­nimo segÃºn presupuesto"
    },
    "packaging": {
      "en": "Spray bottle; fill volume and storage requirements to confirm.",
      "fr": "Flacon spray ; volume et stockage Ã  confirmer.",
      "ar": "Ø¹Ø¨ÙˆØ© Ø¨Ø®Ø§Ø®Ø› Ø§Ù„Ø­Ø¬Ù… ÙˆØ§Ù„ØªØ®Ø²ÙŠÙ† Ù„Ù„ØªØ£ÙƒÙŠØ¯.",
      "es": "Frasco pulverizador; volumen y almacenamiento a confirmar."
    },
    "benefits": {
      "en": [
        "Confirm hydrosol or finished mist.",
        "Review preservation and microbiology.",
        "Choose spray closure and label instructions."
      ],
      "fr": [
        "Confirmer hydrolat ou brume.",
        "VÃ©rifier conservation et microbiologie.",
        "Choisir spray et instructions."
      ],
      "ar": [
        "Ø­Ø¯Ø¯ Ù…Ø§Ø¡Ù‹ Ù…Ù‚Ø·Ø±Ø§Ù‹ Ø£Ùˆ Ø±Ø°Ø§Ø°Ø§Ù‹ Ù†Ù‡Ø§Ø¦ÙŠØ§Ù‹.",
        "Ø±Ø§Ø¬Ø¹ Ø§Ù„Ø­ÙØ¸ ÙˆØ§Ù„Ù…ÙŠÙƒØ±ÙˆØ¨ÙŠÙˆÙ„ÙˆØ¬ÙŠØ§.",
        "Ø§Ø®ØªØ± Ø§Ù„Ø¨Ø®Ø§Ø® ÙˆØ§Ù„ØªØ¹Ù„ÙŠÙ…Ø§Øª."
      ],
      "es": [
        "Confirma hidrolato o bruma.",
        "Revisa conservaciÃ³n y microbiologÃ­a.",
        "Elige pulverizador e instrucciones."
      ]
    },
    "specs": {
      "en": [
        {
          "label": "Formula / grade",
          "value": "Confirm against approved sample"
        },
        {
          "label": "Batch documents",
          "value": "Request applicable documents"
        },
        {
          "label": "Packaging / MOQ",
          "value": "Confirm in written quote"
        }
      ],
      "fr": [
        {
          "label": "Formule / grade",
          "value": "Ã€ confirmer sur Ã©chantillon validÃ©"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "Ã€ confirmer sur devis Ã©crit"
        }
      ],
      "ar": [
        {
          "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„Ø¯Ø±Ø¬Ø©",
          "value": "ØªØ¤ÙƒØ¯ Ø¨Ø§Ù„Ø¹ÙŠÙ†Ø© Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©"
        },
        {
          "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©",
          "value": "Ø§Ø·Ù„Ø¨ Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©"
        },
        {
          "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰",
          "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨"
        }
      ],
      "es": [
        {
          "label": "FÃ³rmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mÃ­nimo",
          "value": "Confirmar en presupuesto escrito"
        }
      ]
    }
  },
  {
    "slug": "sidr-herbal-powder",
    "image": "sidr-powder",
    "collection": "hair",
    "category": {
      "en": "Hair care",
      "fr": "Soins capillaires",
      "ar": "Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø´Ø¹Ø±",
      "es": "Cuidado capilar"
    },
    "name": {
      "en": "Sidr powder",
      "fr": "Poudre de sidr — marque privÃ©e",
      "ar": "Ù…Ø³Ø­ÙˆÙ‚ Ø§Ù„Ø³Ø¯Ø± Ø¨Ø¹Ù„Ø§Ù…ØªÙƒ Ø§Ù„Ø®Ø§ØµØ©",
      "es": "Polvo de sidr"
    },
    "shortDesc": {
      "en": "Plan a dry botanical product for a hair-care collection.",
      "fr": "PrÃ©parez un produit botanique sec pour une gamme capillaire.",
      "ar": "Ø®Ø·Ø· Ù„Ù…Ù†ØªØ¬ Ù†Ø¨Ø§ØªÙŠ Ø¬Ø§Ù Ù„Ù…Ø¬Ù…ÙˆØ¹Ø© Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø´Ø¹Ø±.",
      "es": "Planifica un producto botÃ¡nico seco para cuidado capilar."
    },
    "description": {
      "en": "Before selecting a hair-wash powder, verify the botanical species, plant part, particle size and contaminant specifications. Decide whether to offer a single ingredient or a validated blend; approve handling, mixing and storage instructions for the actual product.",
      "fr": "Avant de choisir une poudre lavante, vÃ©rifiez lâ€™espÃ¨ce botanique, la partie utilisÃ©e, la granulomÃ©trie et les contaminants. DÃ©finissez ingrÃ©dient seul ou mÃ©lange validÃ© ; approuvez les instructions de manipulation, mÃ©lange et stockage.",
      "ar": "Ù‚Ø¨Ù„ Ø§Ø®ØªÙŠØ§Ø± Ù…Ø³Ø­ÙˆÙ‚ ØºØ³Ù„ Ø§Ù„Ø´Ø¹Ø±ØŒ ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ù†ÙˆØ¹ Ø§Ù„Ù†Ø¨Ø§ØªÙŠ ÙˆØ§Ù„Ø¬Ø²Ø¡ Ø§Ù„Ù…Ø³ØªØ¹Ù…Ù„ ÙˆØ§Ù„Ù†Ø¹ÙˆÙ…Ø© ÙˆØ§Ù„Ù…Ù„ÙˆØ«Ø§Øª. Ø­Ø¯Ø¯ Ø§Ù„Ù…ÙƒÙˆÙ† Ø§Ù„Ù…Ù†ÙØ±Ø¯ Ø£Ùˆ Ø§Ù„Ø®Ù„ÙŠØ· Ø§Ù„Ù…Ø¹ØªÙ…Ø¯ØŒ ÙˆØ§Ø¹ØªÙ…Ø¯ ØªØ¹Ù„ÙŠÙ…Ø§Øª Ø§Ù„ØªØ­Ø¶ÙŠØ± ÙˆØ§Ù„ØªØ®Ø²ÙŠÙ†.",
      "es": "Antes de elegir un polvo de lavado, verifica especie botÃ¡nica, parte vegetal, tamaÃ±o de partÃ­cula y contaminantes. Define ingrediente Ãºnico o mezcla validada; aprueba manipulaciÃ³n, mezcla y almacenamiento."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶",
      "es": "MÃ­nimo segÃºn presupuesto"
    },
    "packaging": {
      "en": "Dry-product pouch or jar; format and fill weight confirmed in quote.",
      "fr": "Sachet ou pot sec ; format et poids sur devis.",
      "ar": "ÙƒÙŠØ³ Ø£Ùˆ Ø¹Ø¨ÙˆØ© Ø¬Ø§ÙØ©Ø› Ø§Ù„Ø´ÙƒÙ„ ÙˆØ§Ù„ÙˆØ²Ù† Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø±Ø¶.",
      "es": "Bolsa o tarro seco; formato y peso segÃºn presupuesto."
    },
    "benefits": {
      "en": [
        "Confirm botanical identity before label printing.",
        "Check dry-powder handling and moisture protection.",
        "Agree preparation and storage guidance."
      ],
      "fr": [
        "Confirmer lâ€™identitÃ© botanique avant impression.",
        "VÃ©rifier manipulation et protection contre lâ€™humiditÃ©.",
        "Valider prÃ©paration et stockage."
      ],
      "ar": [
        "ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ù†Ø¨Ø§ØªÙŠØ© Ù‚Ø¨Ù„ Ø§Ù„Ø·Ø¨Ø§Ø¹Ø©.",
        "Ø±Ø§Ø¬Ø¹ Ø§Ù„ØªØ¹Ø§Ù…Ù„ Ù…Ø¹ Ø§Ù„Ù…Ø³Ø­ÙˆÙ‚ ÙˆØ§Ù„Ø­Ù…Ø§ÙŠØ© Ù…Ù† Ø§Ù„Ø±Ø·ÙˆØ¨Ø©.",
        "Ø§Ø¹ØªÙ…Ø¯ Ø§Ù„ØªØ­Ø¶ÙŠØ± ÙˆØ§Ù„ØªØ®Ø²ÙŠÙ†."
      ],
      "es": [
        "Confirma identidad botÃ¡nica antes de imprimir.",
        "Revisa manejo y protecciÃ³n de humedad.",
        "Acuerda preparaciÃ³n y almacenamiento."
      ]
    },
    "specs": {
      "en": [
        {
          "label": "Formula / grade",
          "value": "Confirm against approved sample"
        },
        {
          "label": "Batch documents",
          "value": "Request applicable documents"
        },
        {
          "label": "Packaging / MOQ",
          "value": "Confirm in written quote"
        }
      ],
      "fr": [
        {
          "label": "Formule / grade",
          "value": "Ã€ confirmer sur Ã©chantillon validÃ©"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "Ã€ confirmer sur devis Ã©crit"
        }
      ],
      "ar": [
        {
          "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„Ø¯Ø±Ø¬Ø©",
          "value": "ØªØ¤ÙƒØ¯ Ø¨Ø§Ù„Ø¹ÙŠÙ†Ø© Ø§Ù„Ù…Ø¹ØªÙ…Ø¯Ø©"
        },
        {
          "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©",
          "value": "Ø§Ø·Ù„Ø¨ Ø§Ù„ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ù…Ù†Ø§Ø³Ø¨Ø©"
        },
        {
          "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰",
          "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨"
        }
      ],
      "es": [
        {
          "label": "FÃ³rmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mÃ­nimo",
          "value": "Confirmar en presupuesto escrito"
        }
      ]
    }
  },
  {
    "slug": "cyperus-rotundus-oil",
    "image": "cyperus-rotundus-oil",
    "collection": "oils",
    "category": {
      "en": "Botanical Oils",
      "fr": "Huiles botaniques",
      "ar": "Ø§Ù„Ø²ÙŠÙˆØª Ø§Ù„Ù†Ø¨Ø§ØªÙŠØ©",
      "es": "Aceites botÃ¡nicos"
    },
    "name": {
      "en": "Cyperus Rotundus Oil",
      "fr": "Huile de Cyperus Rotundus — marque privÃ©e",
      "ar": "Ø²ÙŠØª Ø§Ù„Ø³Ø¹Ø¯ (Cyperus Rotundus) — Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©",
      "es": "Aceite de Cyperus Rotundus"
    },
    "shortDesc": {
      "en": "Botanical cosmetic oil for specialized body-care and soothing skin-oil collections.",
      "fr": "Huile cosmÃ©tique botanique pour gammes spÃ©cialisÃ©es de soins du corps.",
      "ar": "Ø²ÙŠØª Ù†Ø¨Ø§ØªÙŠ ØªØ¬Ù…ÙŠÙ„ÙŠ Ù…Ø®ØµØµ Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù… ÙˆØ§Ù„Ø¨Ø´Ø±Ø©.",
      "es": "Aceite cosmÃ©tico botÃ¡nico para lÃ­neas especializadas de cuidado corporal."
    },
    "description": {
      "en": "Cyperus Rotundus Oil (nutgrass rhizome oil) is supplied as a specialized botanical oil for brands developing targeted body-care and post-care cosmetic lines. The exact extraction or carrier-oil preparation method (pure oil, infused oil, or formulated cosmetic oil) is confirmed per batch specification and sample approval.",
      "fr": "L'huile de Cyperus Rotundus est proposÃ©e comme ingrÃ©dient botanique pour les marques dÃ©veloppant des soins corporels ciblÃ©s. Le mode de prÃ©paration exact (huile pure, macÃ©rat ou huile cosmÃ©tique formulÃ©e) est confirmÃ© sur fiche technique et Ã©chantillon.",
      "ar": "ÙŠÙÙ‚Ø¯ÙŽÙ‘Ù… Ø²ÙŠØª Ø§Ù„Ø³Ø¹Ø¯ (Cyperus Rotundus) ÙƒÙ…ÙƒÙˆÙ† Ù†Ø¨Ø§ØªÙŠ Ù„Ù„Ø¹Ù„Ø§Ù…Ø§Øª Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© Ø§Ù„ØªÙŠ ØªØ·ÙˆØ± Ù…Ø³ØªØ­Ø¶Ø±Ø§Øª Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù…. ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯ Ø·Ø±ÙŠÙ‚Ø© Ø§Ù„Ø§Ø³ØªØ®Ù„Ø§Øµ Ø£Ùˆ Ø§Ù„ØªØ­Ø¶ÙŠØ± Ø§Ù„ÙØ¹Ù„ÙŠØ© ÙÙŠ Ø§Ù„Ù…ÙˆØ§ØµÙØ§Øª Ø§Ù„ÙÙ†ÙŠØ© ÙˆØ¹ÙŠÙ†Ø© Ø§Ù„Ù…ÙˆØ§ÙÙ‚Ø©.",
      "es": "El aceite de Cyperus Rotundus se suministra como ingrediente botÃ¡nico para marcas que desarrollan lÃ­neas de cuidado corporal. El mÃ©todo exacto de extracciÃ³n o preparaciÃ³n se confirma en la ficha tÃ©cnica y muestra aprobada."
    },
    "benefits": {
      "en": [
        "Targeted body-care oil serums and post-care routines",
        "Botanical oil blends with argan or sweet almond carrier oils",
        "Custom-labeled retail dropper bottles for specialist beauty lines"
      ],
      "fr": [
        "SÃ©rums corporels ciblÃ©s et routines de soin aprÃ¨s-Ã©pilation",
        "MÃ©langes botaniques avec huiles d'argan ou d'amande douce",
        "Flacons compte-gouttes Ã©tiquetÃ©s pour gammes spÃ©cialisÃ©es"
      ],
      "ar": [
        "Ø²ÙŠÙˆØª Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù… ÙˆØ±ÙˆØªÙŠÙ† Ù…Ø§ Ø¨Ø¹Ø¯ Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¨Ø´Ø±Ø©",
        "Ø®Ù„Ø·Ø§Øª Ù†Ø¨Ø§ØªÙŠØ© Ù…Ø¹ Ø²ÙŠØª Ø§Ù„Ø£Ø±ÙƒØ§Ù† Ø£Ùˆ Ø§Ù„Ø²ÙŠÙˆØª Ø§Ù„Ø­Ø§Ù…Ù„Ø©",
        "Ù‚ÙˆØ§Ø±ÙŠØ± Ù‚Ø·Ø§Ø±Ø© Ø¨Ù…Ù„ØµÙ‚ Ø®Ø§Øµ Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„ØªØ¬Ù…ÙŠÙ„ Ø§Ù„Ù…ØªØ®ØµØµØ©"
      ],
      "es": [
        "Aceites corporales especÃ­ficos y rutinas de cuidado cutÃ¡neo",
        "Mezclas botÃ¡nicas con aceite de argÃ¡n o aceites portadores",
        "Frascos cuentagotas con etiqueta propia para lÃ­neas especializadas"
      ]
    },
    "packaging": {
      "en": "Amber glass dropper bottles, custom printed labels and outer cartons; MOQ confirmed per format.",
      "fr": "Flacons verre ambrÃ© avec pipette, Ã©tiquettes personnalisÃ©es et Ã©tuis ; MOQ confirmÃ© selon format.",
      "ar": "Ù‚ÙˆØ§Ø±ÙŠØ± Ø²Ø¬Ø§Ø¬ÙŠØ© Ø¹Ù†Ø¨Ø±ÙŠØ© Ø¨Ù‚Ø·Ø§Ø±Ø© ÙˆÙ…Ù„ØµÙ‚Ø§Øª Ù…Ø®ØµØµØ© ÙˆØ¹Ù„Ø¨ Ø®Ø§Ø±Ø¬ÙŠØ©Ø› ÙŠØ¤ÙƒØ¯ Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„Ø¹Ø¨ÙˆØ©.",
      "es": "Frascos de vidrio Ã¡mbar con cuentagotas, etiquetas personalizadas y estuches; MOQ confirmado por formato."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "???? ?? ??? ?????", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Botanical identity", "value": "Cyperus rotundus (confirm preparation method on TDS)" },
        { "label": "Batch documents", "value": "COA, SDS & INCI declaration" },
        { "label": "Packaging / MOQ", "value": "Confirm in written quotation" }
      ],
      "fr": [
        { "label": "IdentitÃ© botanique", "value": "Cyperus rotundus (mÃ©thode confirmÃ©e sur fiche)" },
        { "label": "Documents du lot", "value": "COA, FDS et dÃ©claration INCI" },
        { "label": "Conditionnement / MOQ", "value": "ConfirmÃ© sur devis Ã©crit" }
      ],
      "ar": [
        { "label": "Ø§Ù„Ù‡ÙˆÙŠØ© Ø§Ù„Ù†Ø¨Ø§ØªÙŠØ©", "value": "Cyperus rotundus (ØªÙØ¤ÙƒØ¯ Ø·Ø±ÙŠÙ‚Ø© Ø§Ù„ØªØ­Ø¶ÙŠØ± ÙÙŠ Ø§Ù„ÙˆØ±Ù‚Ø© Ø§Ù„ÙÙ†ÙŠØ©)" },
        { "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©", "value": "COA ÙˆSDS ÙˆØ¨ÙŠØ§Ù† INCI" },
        { "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰", "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨" }
      ],
      "es": [
        { "label": "Identidad botÃ¡nica", "value": "Cyperus rotundus (mÃ©todo confirmado en ficha)" },
        { "label": "Documentos del lote", "value": "COA, FDS y declaraciÃ³n INCI" },
        { "label": "Envase / mÃ­nimo", "value": "Confirmar en presupuesto escrito" }
      ]
    }
  },
  {
    "slug": "aker-fassi-clay-pot",
    "image": "aker-fassi-clay-pot",
    "collection": "hammam",
    "category": {
      "en": "Traditional Moroccan Beauty",
      "fr": "BeautÃ© traditionnelle marocaine",
      "ar": "Ø§Ù„Ø¬Ù…Ø§Ù„ Ø§Ù„Ù…ØºØ±Ø¨ÙŠ Ø§Ù„ØªÙ‚Ù„ÙŠØ¯ÙŠ",
      "es": "Belleza tradicional marroquÃ­"
    },
    "name": {
      "en": "Moroccan Aker Fassi Clay Pot",
      "fr": "Pot d'argile Aker Fassi (Matliya) — marque privÃ©e",
      "ar": "Ø·Ø§Ø¬ÙŠÙ† Ø§Ù„Ø¹ÙƒØ± Ø§Ù„ÙØ§Ø³ÙŠ (Ø§Ù„Ù…Ø·Ù„ÙŠØ©) — Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©",
      "es": "Cuenco de arcilla Aker Fassi (Matliya)"
    },
    "shortDesc": {
      "en": "Traditional Moroccan Matliya terracotta clay pot format for heritage cosmetic collections and gift sets.",
      "fr": "Pot traditionnel marocain Matliya en terre cuite pour collections patrimoniales et coffrets.",
      "ar": "ÙˆØ¹Ø§Ø¡ ÙØ®Ø§Ø±ÙŠ Ù…ØºØ±Ø¨ÙŠ ØªÙ‚Ù„ÙŠØ¯ÙŠ (Ø§Ù„Ù…Ø·Ù„ÙŠØ©) Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„ØªØ¬Ù…ÙŠÙ„ Ø§Ù„ØªØ±Ø§Ø«ÙŠØ© ÙˆØµÙ†Ø§Ø¯ÙŠÙ‚ Ø§Ù„Ù‡Ø¯Ø§ÙŠØ§.",
      "es": "Cuenco tradicional marroquÃ­ Matliya de barro cocido para colecciones y estuches de regalo."
    },
    "description": {
      "en": "The Moroccan Matliya is a traditional handcrafted terracotta clay dish associated with Aker Fassi rituals. Available for heritage-inspired beauty brands and curated gift sets. Whether supplied with natural pigment coating or as a finished vessel, exact pigment composition and cosmetic suitability are verified per batch.",
      "fr": "La Matliya marocaine est une coupelle artisanale en terre cuite associÃ©e aux rituels d'Aker Fassi. IdÃ©ale pour les coffrets cadeaux et marques patrimoniales. La composition exacte du pigment et l'usage cosmÃ©tique sont vÃ©rifiÃ©s par lot.",
      "ar": "Ø§Ù„Ù…Ø·Ù„ÙŠØ© Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© ÙˆØ¹Ø§Ø¡ ÙØ®Ø§Ø±ÙŠ ØªÙ‚Ù„ÙŠØ¯ÙŠ ÙŠØ±ØªØ¨Ø· Ø¨Ø·Ù‚ÙˆØ³ Ø§Ù„Ø¹ÙƒØ± Ø§Ù„ÙØ§Ø³ÙŠØŒ Ù…Ø«Ø§Ù„ÙŠ Ù„Ù„Ø¹Ù„Ø§Ù…Ø§Øª Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© Ø§Ù„ØªØ±Ø§Ø«ÙŠØ© ÙˆÙ…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„Ù‡Ø¯Ø§ÙŠØ§. ÙŠØªÙ… Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† ØªØ±ÙƒÙŠØ¨Ø© Ø§Ù„ØµØ¨ØºØ© ÙˆØ§Ù„Ù…Ù„Ø§Ø¡Ù…Ø© Ø§Ù„ØªØ¬Ù…ÙŠÙ„ÙŠØ© Ù„ÙƒÙ„ Ø¯ÙØ¹Ø©.",
      "es": "La Matliya marroquÃ­ es un cuenco artesanal de terracota vinculado a los rituales de Aker Fassi, ideal para colecciones de herencia y estuches de regalo. La composiciÃ³n exacta del pigmento se verifica por lote."
    },
    "benefits": {
      "en": [
        "Heritage Moroccan beauty gift boxes and discovery sets",
        "Traditional hammam and spa retail assortments",
        "Custom-boxed artisan presentation with brand sleeves"
      ],
      "fr": [
        "Coffrets cadeaux beautÃ© marocaine et sets dÃ©couverte",
        "Assortiments hammam et spa pour la vente au dÃ©tail",
        "PrÃ©sentation artisanale en boÃ®te personnalisÃ©e"
      ],
      "ar": [
        "ØµÙ†Ø§Ø¯ÙŠÙ‚ Ù‡Ø¯Ø§ÙŠØ§ Ø§Ù„Ø¬Ù…Ø§Ù„ Ø§Ù„Ù…ØºØ±Ø¨ÙŠ Ø§Ù„ØªÙ‚Ù„ÙŠØ¯ÙŠ ÙˆÙ…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„Ø§ÙƒØªØ´Ø§Ù",
        "ØªØ´ÙƒÙŠÙ„Ø§Øª Ø§Ù„Ø­Ù…Ø§Ù… ÙˆØ§Ù„Ø³Ø¨Ø§ Ù„Ù„Ø¨ÙŠØ¹ Ø¨Ø§Ù„ØªØ¬Ø²Ø¦Ø©",
        "ØªØºÙ„ÙŠÙ Ø­Ø±ÙÙŠ Ø¨Ø¹Ù„Ø¨ ÙˆØ£ÙƒÙ…Ø§Ù… ØªØ­Ù…Ù„ Ø´Ø¹Ø§Ø± Ø§Ù„Ø¹Ù„Ø§Ù…Ø© Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©"
      ],
      "es": [
        "Estuches de regalo de belleza marroquÃ­ tradicional",
        "Surtidos de hammam y spa para venta minorista",
        "PresentaciÃ³n artesanal en cajas personalizadas"
      ]
    },
    "packaging": {
      "en": "Protective individual wrapping, custom branded boxes, belly bands and gift-set inserts.",
      "fr": "Emballage individuel protecteur, boÃ®tes personnalisÃ©es, bandeaux et calages coffret.",
      "ar": "ØªØºÙ„ÙŠÙ ÙØ±Ø¯ÙŠ ÙˆØ§Ù‚Ù ÙˆØ¹Ù„Ø¨ Ù…Ø®ØµØµØ© ÙˆØ£Ø´Ø±Ø·Ø© Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© ÙˆØ­Ø´ÙˆØ§Øª Ù‡Ø¯Ø§ÙŠØ§.",
      "es": "Envoltorio individual protector, cajas personalizadas y fajines de marca."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "???? ?? ??? ?????", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Vessel material", "value": "Handcrafted Moroccan terracotta clay" },
        { "label": "Pigment / suitability", "value": "Verified per batch before cosmetic claims" },
        { "label": "Packaging / MOQ", "value": "Confirm in written quotation" }
      ],
      "fr": [
        { "label": "MatÃ©riau", "value": "Terre cuite artisanale marocaine" },
        { "label": "Pigment / usage", "value": "VÃ©rifiÃ© par lot avant toute allÃ©gation" },
        { "label": "Conditionnement / MOQ", "value": "ConfirmÃ© sur devis Ã©crit" }
      ],
      "ar": [
        { "label": "Ù…Ø§Ø¯Ø© Ø§Ù„ÙˆØ¹Ø§Ø¡", "value": "ÙØ®Ø§Ø± Ù…ØºØ±Ø¨ÙŠ ØªÙ‚Ù„ÙŠØ¯ÙŠ Ù…ØµÙ†ÙˆØ¹ ÙŠØ¯ÙˆÙŠÙ‹Ø§" },
        { "label": "Ø§Ù„ØµØ¨ØºØ© / Ø§Ù„Ù…Ù„Ø§Ø¡Ù…Ø©", "value": "ØªÙØªØ­Ù‚Ù‚ Ù„ÙƒÙ„ Ø¯ÙØ¹Ø© Ù‚Ø¨Ù„ Ø£ÙŠ Ø§Ø¯Ø¹Ø§Ø¡ ØªØ¬Ù…ÙŠÙ„ÙŠ" },
        { "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰", "value": "ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ù…ÙƒØªÙˆØ¨" }
      ],
      "es": [
        { "label": "Material", "value": "Barro cocido artesanal marroquÃ­" },
        { "label": "Pigmento / uso", "value": "Verificado por lote antes de declarar uso" },
        { "label": "Envase / mÃ­nimo", "value": "Confirmar en presupuesto escrito" }
      ]
    }
  },
  {
    "slug": "moroccan-kessa-glove",
    "image": "moroccan-kessa-glove",
    "collection": "hammam",
    "category": {
      "en": "Hammam & Spa",
      "fr": "Hammam & Spa",
      "ar": "Ø§Ù„Ø­Ù…Ø§Ù… ÙˆØ§Ù„Ø³Ø¨Ø§",
      "es": "Hammam y Spa"
    },
    "name": {
      "en": "Moroccan Kessa Exfoliating Glove",
      "fr": "Gant Kessa exfoliant marocain — marque privÃ©e",
      "ar": "Ù„ÙŠÙØ© Ø§Ù„ÙƒÙŠØ³Ø© Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© Ù„Ù„ØªÙ‚Ø´ÙŠØ± — Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©",
      "es": "Guante exfoliante marroquÃ­ Kessa"
    },
    "shortDesc": {
      "en": "Traditional Moroccan hammam exfoliating glove with custom branded cuff and retail packaging.",
      "fr": "Gant de gommage traditionnel du hammam avec manchette personnalisÃ©e et emballage retail.",
      "ar": "Ù‚ÙØ§Ø² ØªÙ‚Ø´ÙŠØ± Ù…ØºØ±Ø¨ÙŠ ØªÙ‚Ù„ÙŠØ¯ÙŠ Ù„Ù„Ø­Ù…Ø§Ù… Ù…Ø¹ Ø´Ø±ÙŠØ· Ù…Ø·Ø±Ø² Ø£Ùˆ Ù…Ø·Ø¨ÙˆØ¹ Ø¨Ø´Ø¹Ø§Ø± Ø§Ù„Ø¹Ù„Ø§Ù…Ø© Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©.",
      "es": "Guante exfoliante tradicional de hammam con puÃ±o personalizado y envase minorista."
    },
    "description": {
      "en": "The Moroccan Kessa glove is a woven exfoliating mitt designed for mechanical skin exfoliation during traditional hammam rituals, pairing naturally with Moroccan Black Soap and Ghassoul clay. Supplied with custom-branded elastic cuffs in multiple colors for spas and private-label body-care sets.",
      "fr": "Le gant Kessa marocain est un gant tissÃ© conÃ§u pour l'exfoliation mÃ©canique lors du rituel du hammam, en complÃ©ment du savon noir et du ghassoul. Disponible avec manchette personnalisÃ©e en plusieurs coloris.",
      "ar": "Ù‚ÙØ§Ø² Ø§Ù„ÙƒÙŠØ³Ø© Ø§Ù„Ù…ØºØ±Ø¨ÙŠ Ù‡Ùˆ Ù‚ÙØ§Ø² Ù…Ù†Ø³ÙˆØ¬ Ù…Ø®ØµØµ Ù„Ù„ØªÙ‚Ø´ÙŠØ± Ø§Ù„Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠ Ø®Ù„Ø§Ù„ Ø·Ù‚ÙˆØ³ Ø§Ù„Ø­Ù…Ø§Ù… Ø§Ù„Ù…ØºØ±Ø¨ÙŠØŒ ÙˆÙŠØªÙƒØ§Ù…Ù„ Ù…Ø¹ Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ø¨Ù„Ø¯ÙŠ ÙˆØ§Ù„ØºØ§Ø³ÙˆÙ„. Ù…ØªÙˆÙØ± Ø¨Ø£Ù„ÙˆØ§Ù† Ù…ØªØ¹Ø¯Ø¯Ø© Ù…Ø¹ Ø´Ø±ÙŠØ· Ù…Ø®ØµØµ Ø¨Ø´Ø¹Ø§Ø± Ø¹Ù„Ø§Ù…ØªÙƒ.",
      "es": "El guante Kessa marroquÃ­ es un guante tejido para exfoliaciÃ³n mecÃ¡nica en el ritual del hammam, ideal junto al jabÃ³n negro y el ghassoul. Disponible en varios colores con puÃ±o personalizado."
    },
    "benefits": {
      "en": [
        "Mechanical exfoliation following Moroccan Black Soap application",
        "Professional spa and hammam treatment menus",
        "Branded hammam gift sets paired with Black Soap and Ghassoul"
      ],
      "fr": [
        "Exfoliation mÃ©canique aprÃ¨s application du savon noir marocain",
        "Protocoles professionnels de spas et hammams",
        "Coffrets hammam associÃ©s au savon noir et au ghassoul"
      ],
      "ar": [
        "Ø§Ù„ØªÙ‚Ø´ÙŠØ± Ø§Ù„Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠ Ø¨Ø¹Ø¯ Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ø¨Ù„Ø¯ÙŠ Ø§Ù„Ù…ØºØ±Ø¨ÙŠ",
        "Ø¨Ø±Ø§Ù…Ø¬ Ø§Ù„Ø³Ø¨Ø§ ÙˆØ§Ù„Ø­Ù…Ø§Ù…Ø§Øª Ø§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠØ©",
        "Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ù‡Ø¯Ø§ÙŠØ§ Ø§Ù„Ø­Ù…Ø§Ù… Ù…Ø¹ Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ø¨Ù„Ø¯ÙŠ ÙˆØ§Ù„ØºØ§Ø³ÙˆÙ„"
      ],
      "es": [
        "ExfoliaciÃ³n mecÃ¡nica tras aplicar jabÃ³n negro marroquÃ­",
        "Tratamientos profesionales de spa y hammam",
        "Estuches de regalo combinados con jabÃ³n negro y ghassoul"
      ]
    },
    "packaging": {
      "en": "Custom logo woven/printed cuff, individual polybag or kraft sleeve, and hammam gift-box pairing.",
      "fr": "Manchette logo tissÃ©e/imprimÃ©e, pochette individuelle ou fourreau kraft, et coffrets hammam.",
      "ar": "Ø´Ø±ÙŠØ· Ù…Ø¹ØµÙ… Ø¨Ø´Ø¹Ø§Ø± Ù…Ø®ØµØµØŒ ØªØºÙ„ÙŠÙ ÙØ±Ø¯ÙŠ Ø£Ùˆ ØºÙ„Ø§Ù ÙƒØ±Ø§ÙØªØŒ ÙˆØªØ¬Ù‡ÙŠØ² ØµÙ†Ø§Ø¯ÙŠÙ‚ Ø§Ù„Ø­Ù…Ø§Ù….",
      "es": "PuÃ±o con logotipo personalizado, bolsa individual o funda kraft, y estuches de hammam."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "???? ?? ??? ?????", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Function", "value": "Mechanical exfoliation (non-therapeutic)" },
        { "label": "Textile composition", "value": "Confirmed per batch specification" },
        { "label": "Branding / MOQ", "value": "Custom cuff logo; confirm MOQ in quote" }
      ],
      "fr": [
        { "label": "Fonction", "value": "Exfoliation mÃ©canique (non thÃ©rapeutique)" },
        { "label": "Composition textile", "value": "ConfirmÃ©e sur fiche technique" },
        { "label": "Personnalisation / MOQ", "value": "Logo sur manchette ; MOQ sur devis" }
      ],
      "ar": [
        { "label": "Ø§Ù„ÙˆØ¸ÙŠÙØ©", "value": "ØªÙ‚Ø´ÙŠØ± Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠ (ØºÙŠØ± Ø¹Ù„Ø§Ø¬ÙŠ)" },
        { "label": "ØªØ±ÙƒÙŠØ¨Ø© Ø§Ù„Ù†Ø³ÙŠØ¬", "value": "ØªÙØ¤ÙƒØ¯ ÙÙŠ Ù…ÙˆØ§ØµÙØ§Øª Ø§Ù„Ø¯ÙØ¹Ø©" },
        { "label": "Ø§Ù„ØªØ®ØµÙŠØµ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰", "value": "Ø´Ø¹Ø§Ø± Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø¹ØµÙ…Ø› ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø¹Ø±Ø¶ Ø§Ù„Ø³Ø¹Ø±" }
      ],
      "es": [
        { "label": "FunciÃ³n", "value": "ExfoliaciÃ³n mecÃ¡nica (no terapÃ©utica)" },
        { "label": "ComposiciÃ³n textil", "value": "Confirmada por lote" },
        { "label": "Marca / mÃ­nimo", "value": "Logotipo en el puÃ±o; mÃ­nimo en presupuesto" }
      ]
    }
  },
  {
    "slug": "blue-nila",
    "image": "blue-nila",
    "collection": "hammam",
    "category": {
      "en": "Traditional Moroccan Beauty",
      "fr": "BeautÃ© traditionnelle marocaine",
      "ar": "Ø§Ù„Ø¬Ù…Ø§Ù„ Ø§Ù„Ù…ØºØ±Ø¨ÙŠ Ø§Ù„ØªÙ‚Ù„ÙŠØ¯ÙŠ",
      "es": "Belleza tradicional marroquÃ­"
    },
    "name": {
      "en": "Moroccan Blue Nila — Powder & Stone",
      "fr": "Nila bleue marocaine (Poudre & Pierre) — marque privÃ©e",
      "ar": "Ø§Ù„Ù†ÙŠÙ„Ø© Ø§Ù„Ø²Ø±Ù‚Ø§Ø¡ Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© (Ù…Ø³Ø­ÙˆÙ‚ ÙˆØ­Ø¬Ø±) — Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©",
      "es": "Nila azul marroquÃ­ (Polvo y Piedra)"
    },
    "shortDesc": {
      "en": "Moroccan Blue Nila supplied in both fine powder and raw stone formats with custom private-label packaging.",
      "fr": "Nila bleue marocaine disponible en poudre fine et en pierre brute avec emballage marque privÃ©e.",
      "ar": "Ø§Ù„Ù†ÙŠÙ„Ø© Ø§Ù„Ø²Ø±Ù‚Ø§Ø¡ Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© Ù…ØªÙˆÙØ±Ø© Ø¨ØµÙŠØºØ© Ù…Ø³Ø­ÙˆÙ‚ Ù†Ø§Ø¹Ù… ÙˆØ£Ø­Ø¬Ø§Ø± Ø®Ø§Ù… Ù…Ø¹ ØªØºÙ„ÙŠÙ Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©.",
      "es": "Nila azul marroquÃ­ en formato polvo fino y piedra bruta con envase de marca propia."
    },
    "description": {
      "en": "Moroccan Blue Nila is supplied in two distinct commercial formats—fine Powder and raw Stone—for brands developing traditional hammam masks and heritage body-care lines. Because products sold as Nila vary in composition, exact ingredient identity and cosmetic suitability are verified per batch before private-label production.",
      "fr": "La Nila bleue marocaine est proposÃ©e en deux formats distincts — Poudre fine et Pierre brute — pour les marques dÃ©veloppant des masques et soins du hammam. La composition exacte et la conformitÃ© cosmÃ©tique sont vÃ©rifiÃ©es par lot.",
      "ar": "ØªÙÙˆÙÙŽÙ‘Ø± Ø§Ù„Ù†ÙŠÙ„Ø© Ø§Ù„Ø²Ø±Ù‚Ø§Ø¡ Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© Ø¨ØµÙŠØºØªÙŠÙ†: Ù…Ø³Ø­ÙˆÙ‚ Ù†Ø§Ø¹Ù… ÙˆØ­Ø¬Ø± Ø®Ø§Ù…ØŒ Ù„Ù„Ø¹Ù„Ø§Ù…Ø§Øª Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© Ø§Ù„ØªÙŠ ØªØ·ÙˆØ± Ø£Ù‚Ù†Ø¹Ø© Ø§Ù„Ø­Ù…Ø§Ù… ÙˆÙ…Ø³ØªØ­Ø¶Ø±Ø§Øª Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù…. ÙŠØªÙ… Ø§Ù„ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© Ø§Ù„ÙØ¹Ù„ÙŠØ© ÙˆØ§Ù„Ù…Ù„Ø§Ø¡Ù…Ø© Ø§Ù„ØªØ¬Ù…ÙŠÙ„ÙŠØ© Ù„ÙƒÙ„ Ø¯ÙØ¹Ø©.",
      "es": "La Nila azul marroquÃ­ se suministra en dos formatos — Polvo fino y Piedra bruta — para lÃ­neas de hammam y cuidado corporal. La identidad exacta del ingrediente y su idoneidad cosmÃ©tica se verifican por lote."
    },
    "benefits": {
      "en": [
        "Traditional hammam body and face mask formulations",
        "Powder-filled retail jars or moisture-barrier pouches",
        "Raw stone format for artisan and heritage-led collections"
      ],
      "fr": [
        "Formulations de masques corporels et visage pour le hammam",
        "Pots scellÃ©s ou sachets barriÃ¨re pour la poudre",
        "Format pierre brute pour collections artisanales"
      ],
      "ar": [
        "ØªØ±ÙƒÙŠØ¨Ø§Øª Ø£Ù‚Ù†Ø¹Ø© Ø§Ù„Ø¬Ø³Ù… ÙˆØ§Ù„ÙˆØ¬Ù‡ Ø§Ù„ØªÙ‚Ù„ÙŠØ¯ÙŠØ© Ù„Ù„Ø­Ù…Ø§Ù…",
        "Ø¨Ø±Ø·Ù…Ø§Ù†Ø§Øª Ù…Ø­ÙƒÙ…Ø© Ø§Ù„Ø¥ØºÙ„Ø§Ù‚ Ø£Ùˆ Ø£ÙƒÙŠØ§Ø³ Ø¹Ø§Ø²Ù„Ø© Ù„Ù„Ø±Ø·ÙˆØ¨Ø© Ù„Ù„Ù…Ø³Ø­ÙˆÙ‚",
        "ØµÙŠØºØ© Ø§Ù„Ø­Ø¬Ø± Ø§Ù„Ø®Ø§Ù… Ù„Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„ØªØ±Ø§Ø«ÙŠØ© ÙˆØ§Ù„Ø­Ø±ÙÙŠØ©"
      ],
      "es": [
        "FÃ³rmulas de mascarillas corporales y faciales para hammam",
        "Tarros sellados o bolsas barrera para formato polvo",
        "Formato piedra bruta para colecciones artesanales"
      ]
    },
    "packaging": {
      "en": "Opaque/dark moisture-barrier jars, stand-up pouches, or custom boxes; MOQ confirmed per format.",
      "fr": "Pots opaques barriÃ¨re Ã  l'humiditÃ©, sachets stand-up ou boÃ®tes personnalisÃ©es ; MOQ sur devis.",
      "ar": "Ø¨Ø±Ø·Ù…Ø§Ù†Ø§Øª Ù…Ø¹ØªÙ…Ø© Ø¹Ø§Ø²Ù„Ø© Ù„Ù„Ø±Ø·ÙˆØ¨Ø© Ø£Ùˆ Ø£ÙƒÙŠØ§Ø³ Ù‚Ø§Ø¦Ù…Ø© Ø£Ùˆ Ø¹Ù„Ø¨ Ù…Ø®ØµØµØ©Ø› ÙŠØ¤ÙƒØ¯ Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ø­Ø³Ø¨ Ø§Ù„ØµÙŠØºØ©.",
      "es": "Tarros opacos antihumedad, bolsas stand-up o cajas personalizadas; mÃ­nimo confirmado por formato."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "???? ?? ??? ?????", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Available formats", "value": "Powder (fine) & Stone (raw chunks)" },
        { "label": "Ingredient identity", "value": "Verified per batch (COA / SDS)" },
        { "label": "Packaging / MOQ", "value": "Moisture-barrier jars or pouches; confirm in quote" }
      ],
      "fr": [
        { "label": "Formats disponibles", "value": "Poudre fine & Pierre brute" },
        { "label": "IdentitÃ© ingrÃ©dient", "value": "VÃ©rifiÃ©e par lot (COA / FDS)" },
        { "label": "Conditionnement / MOQ", "value": "Pots ou sachets barriÃ¨re ; confirmÃ© sur devis" }
      ],
      "ar": [
        { "label": "Ø§Ù„ØµÙŠØº Ø§Ù„Ù…ØªÙˆÙØ±Ø©", "value": "Ù…Ø³Ø­ÙˆÙ‚ Ù†Ø§Ø¹Ù… ÙˆØ­Ø¬Ø± Ø®Ø§Ù…" },
        { "label": "Ù‡ÙˆÙŠØ© Ø§Ù„Ù…ÙƒÙˆÙ†", "value": "ØªÙØªØ­Ù‚Ù‚ Ù„ÙƒÙ„ Ø¯ÙØ¹Ø© (COA / SDS)" },
        { "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰", "value": "Ø¨Ø±Ø·Ù…Ø§Ù†Ø§Øª Ø£Ùˆ Ø£ÙƒÙŠØ§Ø³ Ø¹Ø§Ø²Ù„Ø©Ø› ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø§Ù„Ø¹Ø±Ø¶" }
      ],
      "es": [
        { "label": "Formatos disponibles", "value": "Polvo fino y Piedra bruta" },
        { "label": "Identidad del ingrediente", "value": "Verificada por lote (COA / FDS)" },
        { "label": "Envase / mÃ­nimo", "value": "Tarros o bolsas barrera; confirmar en presupuesto" }
      ]
    }
  },
  {
    "slug": "moroccan-musk-bars",
    "image": "moroccan-musk-bars",
    "collection": "body",
    "category": {
      "en": "Fragrance",
      "fr": "Parfums solides",
      "ar": "Ø§Ù„Ø¹Ø·ÙˆØ± Ø§Ù„ØµÙ„Ø¨Ø©",
      "es": "Fragancias sÃ³lidas"
    },
    "name": {
      "en": "Moroccan Solid Musk Bars",
      "fr": "CarrÃ©s de musc solide marocains — marque privÃ©e",
      "ar": "Ù…ÙƒØ¹Ø¨Ø§Øª Ø§Ù„Ù…Ø³Ùƒ Ø§Ù„ØµÙ„Ø¨ Ø§Ù„Ù…ØºØ±Ø¨ÙŠ — Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©",
      "es": "Pastillas de almizcle sÃ³lido marroquÃ­es"
    },
    "shortDesc": {
      "en": "Moroccan solid fragrance cubes in assorted scents for branded fragrance collections and gift boxes.",
      "fr": "Cubes de parfum solide marocains dÃ©clinÃ©s en plusieurs senteurs pour coffrets et gammes parfumÃ©es.",
      "ar": "Ù…ÙƒØ¹Ø¨Ø§Øª Ø¹Ø·Ø±ÙŠØ© ØµÙ„Ø¨Ø© Ø¨Ø±ÙˆØ§Ø¦Ø­ Ù…ØªÙ†ÙˆØ¹Ø© Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„Ø¹Ø·ÙˆØ± ÙˆØµÙ†Ø§Ø¯ÙŠÙ‚ Ø§Ù„Ù‡Ø¯Ø§ÙŠØ§.",
      "es": "Cubos de fragancia sÃ³lida marroquÃ­es en varios aromas para colecciones y estuches de regalo."
    },
    "description": {
      "en": "Moroccan solid musk bars are fragranced solid cubes (distinct from cleansing soap) used in traditional home, linen and personal fragrance assortments. Available in multiple scents and colors—including Amber, Oud, Black Musk, Jasmine, Patchouli, Musk, Rose, Lavender, Lemon and Vanilla—with custom-branded boxes.",
      "fr": "Les carrÃ©s de musc solide marocains sont des cubes parfumÃ©s (distincts du savon lavant) destinÃ©s aux gammes de parfums d'intÃ©rieur, linge et coffrets cadeaux. Disponibles en plusieurs senteurs avec boÃ®tes personnalisÃ©es.",
      "ar": "Ù…ÙƒØ¹Ø¨Ø§Øª Ø§Ù„Ù…Ø³Ùƒ Ø§Ù„ØµÙ„Ø¨ Ø§Ù„Ù…ØºØ±Ø¨ÙŠ Ù‡ÙŠ Ù…ÙƒØ¹Ø¨Ø§Øª Ø¹Ø·Ø±ÙŠØ© ØµÙ„Ø¨Ø© (ØªØ®ØªÙ„Ù Ø¹Ù† Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ù…Ù†Ø¸Ù) ØªÙØ³ØªØ®Ø¯Ù… ÙÙŠ Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ø§Ù„ØªØ¹Ø·ÙŠØ± ÙˆØµÙ†Ø§Ø¯ÙŠÙ‚ Ø§Ù„Ù‡Ø¯Ø§ÙŠØ§. Ù…ØªÙˆÙØ±Ø© Ø¨Ø±ÙˆØ§Ø¦Ø­ ÙˆØ£Ù„ÙˆØ§Ù† Ù…ØªØ¹Ø¯Ø¯Ø© Ù…Ø¹ Ø¹Ù„Ø¨ Ù…Ø®ØµØµØ©.",
      "es": "Las pastillas de almizcle sÃ³lido marroquÃ­es son cubos perfumados (distintos del jabÃ³n limpiador) para colecciones de fragancia y estuches de regalo, disponibles en mÃºltiples aromas con cajas personalizadas."
    },
    "benefits": {
      "en": [
        "Branded solid fragrance gift boxes and discovery assortments",
        "Home, wardrobe and linen scenting collections",
        "Specialty Moroccan beauty retail displays"
      ],
      "fr": [
        "Coffrets cadeaux de parfums solides et assortiments dÃ©couverte",
        "Collections de parfum d'intÃ©rieur et de linge",
        "PrÃ©sentoirs spÃ©cialisÃ©s pour boutiques beautÃ©"
      ],
      "ar": [
        "ØµÙ†Ø§Ø¯ÙŠÙ‚ Ù‡Ø¯Ø§ÙŠØ§ Ø§Ù„Ø¹Ø·ÙˆØ± Ø§Ù„ØµÙ„Ø¨Ø© ÙˆØªØ´ÙƒÙŠÙ„Ø§Øª Ø§Ù„Ø§ÙƒØªØ´Ø§Ù",
        "Ù…Ø¬Ù…ÙˆØ¹Ø§Øª ØªØ¹Ø·ÙŠØ± Ø§Ù„Ù…Ù†Ø²Ù„ ÙˆØ§Ù„Ø®Ø²Ø§Ø¦Ù† ÙˆØ§Ù„Ù…Ù„Ø§Ø¨Ø³",
        "Ø¹Ø±ÙˆØ¶ Ø§Ù„Ø¨ÙŠØ¹ Ø¨Ø§Ù„ØªØ¬Ø²Ø¦Ø© Ù„Ù…Ø³ØªØ­Ø¶Ø±Ø§Øª Ø§Ù„Ø¬Ù…Ø§Ù„ Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ©"
      ],
      "es": [
        "Estuches de regalo de fragancia sÃ³lida y surtidos",
        "Colecciones de ambientaciÃ³n para hogar y ropa",
        "Expositores minoristas de belleza marroquÃ­"
      ]
    },
    "packaging": {
      "en": "Individual cellophane/paper wrap, custom printed rigid boxes and multi-cube gift sets.",
      "fr": "Emballage individuel, boÃ®tes rigides imprimÃ©es et coffrets multi-cubes.",
      "ar": "ØªØºÙ„ÙŠÙ ÙØ±Ø¯ÙŠØŒ Ø¹Ù„Ø¨ Ù…Ø·Ø¨ÙˆØ¹Ø© Ù…Ø®ØµØµØ©ØŒ ÙˆÙ…Ø¬Ù…ÙˆØ¹Ø§Øª Ù‡Ø¯Ø§ÙŠØ§ Ù…ØªØ¹Ø¯Ø¯Ø© Ø§Ù„Ù…ÙƒØ¹Ø¨Ø§Øª.",
      "es": "Envoltorio individual, cajas rÃ­gidas impresas y estuches de varios cubos."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "???? ?? ??? ?????", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Product type", "value": "Solid fragrance bar (not a cleansing soap)" },
        { "label": "Safety / fragrance", "value": "SDS & intended use confirmed per batch" },
        { "label": "Packaging / MOQ", "value": "Custom boxes & gift sets; confirm in quote" }
      ],
      "fr": [
        { "label": "Type de produit", "value": "Parfum solide (non un savon lavant)" },
        { "label": "SÃ©curitÃ© / parfum", "value": "FDS et usage confirmÃ©s par lot" },
        { "label": "Conditionnement / MOQ", "value": "BoÃ®tes et coffrets ; confirmÃ© sur devis" }
      ],
      "ar": [
        { "label": "Ù†ÙˆØ¹ Ø§Ù„Ù…Ù†ØªØ¬", "value": "Ø¹Ø·Ø± ØµÙ„Ø¨ (ÙˆÙ„ÙŠØ³ ØµØ§Ø¨ÙˆÙ†Ù‹Ø§ Ù…Ù†Ø¸ÙÙ‹Ø§)" },
        { "label": "Ø§Ù„Ø³Ù„Ø§Ù…Ø© / Ø§Ù„Ø¹Ø·Ø±", "value": "SDS ÙˆØ¥Ø±Ø´Ø§Ø¯Ø§Øª Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… Ù…Ø¤ÙƒØ¯Ø© Ù„ÙƒÙ„ Ø¯ÙØ¹Ø©" },
        { "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰", "value": "Ø¹Ù„Ø¨ ÙˆÙ…Ø¬Ù…ÙˆØ¹Ø§Øª Ù…Ø®ØµØµØ©Ø› ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø§Ù„Ø¹Ø±Ø¶" }
      ],
      "es": [
        { "label": "Tipo de producto", "value": "Fragancia sÃ³lida (no es jabÃ³n limpiador)" },
        { "label": "Seguridad / aroma", "value": "FDS y uso previstos confirmados por lote" },
        { "label": "Envase / mÃ­nimo", "value": "Cajas y estuches; confirmar en presupuesto" }
      ]
    }
  },
  {
    "slug": "moroccan-tabrima-powder",
    "image": "moroccan-tabrima-powder",
    "collection": "hammam",
    "category": {
      "en": "Hammam & Spa",
      "fr": "Hammam & Spa",
      "ar": "Ø§Ù„Ø­Ù…Ø§Ù… ÙˆØ§Ù„Ø³Ø¨Ø§",
      "es": "Hammam y Spa"
    },
    "name": {
      "en": "Moroccan Tabrima Hammam Powder",
      "fr": "Poudre Tabrima marocaine du hammam — marque privÃ©e",
      "ar": "Ø¨ÙˆØ¯Ø±Ø© Ø§Ù„ØªØ¨Ø±ÙŠÙ…Ø© Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© Ù„Ù„Ø­Ù…Ø§Ù… — Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©",
      "es": "Polvo Tabrima marroquÃ­ de hammam"
    },
    "shortDesc": {
      "en": "Traditional Moroccan botanical hammam body-mask powder for spas and heritage body-care brands.",
      "fr": "Poudre botanique traditionnelle du hammam pour spas et marques de soins corporels.",
      "ar": "Ù…Ø³Ø­ÙˆÙ‚ Ø¹Ø´Ø¨ÙŠ ØªÙ‚Ù„ÙŠØ¯ÙŠ Ù„Ù„Ø­Ù…Ø§Ù… Ø§Ù„Ù…ØºØ±Ø¨ÙŠ Ù…Ø®ØµØµ Ù„Ù„Ø³Ø¨Ø§ ÙˆØ¹Ù„Ø§Ù…Ø§Øª Ø§Ù„Ø¹Ù†Ø§ÙŠØ© Ø¨Ø§Ù„Ø¬Ø³Ù….",
      "es": "Polvo botÃ¡nico tradicional de hammam para spas y marcas de cuidado corporal."
    },
    "description": {
      "en": "Moroccan Tabrima is a traditional botanical powder blend used in hammam body-mask rituals, typically mixed with Moroccan Black Soap, rose water or warm water. Because Tabrima recipes vary, the exact botanical ingredient list and INCI breakdown are confirmed per batch prior to private-label production.",
      "fr": "La Tabrima marocaine est un mÃ©lange traditionnel de poudres vÃ©gÃ©tales utilisÃ© en masque corporel au hammam, gÃ©nÃ©ralement dÃ©layÃ© avec du savon noir ou de l'eau de rose. La liste INCI exacte est confirmÃ©e par lot.",
      "ar": "Ø§Ù„ØªØ¨Ø±ÙŠÙ…Ø© Ø§Ù„Ù…ØºØ±Ø¨ÙŠØ© Ù‡ÙŠ Ø®Ù„Ø·Ø© ØªÙ‚Ù„ÙŠØ¯ÙŠØ© Ù…Ù† Ø§Ù„Ø£Ø¹Ø´Ø§Ø¨ Ø§Ù„Ù…Ø·Ø­ÙˆÙ†Ø© ØªÙØ³ØªØ®Ø¯Ù… ÙÙŠ Ø·Ù‚ÙˆØ³ Ø§Ù„Ø­Ù…Ø§Ù… Ø§Ù„Ù…ØºØ±Ø¨ÙŠØŒ ÙˆØªÙØ®Ù„Ø· Ø¹Ø§Ø¯Ø©Ù‹ Ù…Ø¹ Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ø¨Ù„Ø¯ÙŠ Ø£Ùˆ Ù…Ø§Ø¡ Ø§Ù„ÙˆØ±Ø¯. ÙŠØªÙ… ØªØ£ÙƒÙŠØ¯ Ù‚Ø§Ø¦Ù…Ø© Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª Ø§Ù„Ø¯Ù‚ÙŠÙ‚Ø© Ù„ÙƒÙ„ Ø¯ÙØ¹Ø© Ù‚Ø¨Ù„ Ø§Ù„Ø¥Ù†ØªØ§Ø¬.",
      "es": "La Tabrima marroquÃ­ es una mezcla botÃ¡nica tradicional en polvo para mascarillas corporales de hammam, combinada habitualmente con jabÃ³n negro o agua de rosas. La composiciÃ³n exacta se confirma por lote."
    },
    "benefits": {
      "en": [
        "Traditional hammam body-mask treatments mixed with Black Soap or rose water",
        "Professional spa body-wrap and exfoliation rituals",
        "Private-label retail jars and moisture-barrier pouches"
      ],
      "fr": [
        "Masques corporels traditionnels mÃ©langÃ©s au savon noir ou Ã  l'eau de rose",
        "Rituels d'enveloppement et gommage en spa professionnel",
        "Pots retail et sachets barriÃ¨re sous marque privÃ©e"
      ],
      "ar": [
        "Ø£Ù‚Ù†Ø¹Ø© Ø§Ù„Ø¬Ø³Ù… Ø§Ù„ØªÙ‚Ù„ÙŠØ¯ÙŠØ© Ø§Ù„Ù…Ù…Ø²ÙˆØ¬Ø© Ø¨Ø§Ù„ØµØ§Ø¨ÙˆÙ† Ø§Ù„Ø¨Ù„Ø¯ÙŠ Ø£Ùˆ Ù…Ø§Ø¡ Ø§Ù„ÙˆØ±Ø¯",
        "Ø·Ù‚ÙˆØ³ Ø§Ù„Ø¹Ù†Ø§ÙŠØ© ÙˆØ§Ù„ØªÙ‚Ø´ÙŠØ± ÙÙŠ Ù…Ø±Ø§ÙƒØ² Ø§Ù„Ø³Ø¨Ø§ Ø§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠØ©",
        "Ø¨Ø±Ø·Ù…Ø§Ù†Ø§Øª ÙˆØ£ÙƒÙŠØ§Ø³ Ø¹Ø§Ø²Ù„Ø© Ù„Ù„Ø±Ø·ÙˆØ¨Ø© Ø¨Ø¹Ù„Ø§Ù…Ø© ØªØ¬Ø§Ø±ÙŠØ© Ø®Ø§ØµØ©"
      ],
      "es": [
        "Mascarillas corporales tradicionales mezcladas con jabÃ³n negro o agua de rosas",
        "Rituales profesionales de spa y envoltura corporal",
        "Tarros minoristas y bolsas barrera de marca propia"
      ]
    },
    "packaging": {
      "en": "Moisture-barrier jars and pouches with custom labels; store in a cool, dry place.",
      "fr": "Pots et sachets barriÃ¨re Ã  l'humiditÃ© avec Ã©tiquettes personnalisÃ©es ; conserver au sec.",
      "ar": "Ø¨Ø±Ø·Ù…Ø§Ù†Ø§Øª ÙˆØ£ÙƒÙŠØ§Ø³ Ø¹Ø§Ø²Ù„Ø© Ù„Ù„Ø±Ø·ÙˆØ¨Ø© Ø¨Ù…Ù„ØµÙ‚Ø§Øª Ù…Ø®ØµØµØ©Ø› ÙŠÙØ­ÙØ¸ ÙÙŠ Ù…ÙƒØ§Ù† Ø¨Ø§Ø±Ø¯ ÙˆØ¬Ø§Ù.",
      "es": "Tarros y bolsas antihumedad con etiquetas personalizadas; conservar en lugar seco."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "???? ?? ??? ?????", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Formula / recipe", "value": "Batch-specific INCI confirmed before approval" },
        { "label": "Batch documents", "value": "COA, SDS & INCI declaration" },
        { "label": "Packaging / MOQ", "value": "Moisture-barrier jars/pouches; confirm in quote" }
      ],
      "fr": [
        { "label": "Formule / recette", "value": "INCI spÃ©cifique au lot confirmÃ© avant accord" },
        { "label": "Documents du lot", "value": "COA, FDS et dÃ©claration INCI" },
        { "label": "Conditionnement / MOQ", "value": "Pots/sachets barriÃ¨re ; confirmÃ© sur devis" }
      ],
      "ar": [
        { "label": "Ø§Ù„ØªØ±ÙƒÙŠØ¨Ø© / Ø§Ù„ÙˆØµÙØ©", "value": "ØªÙØ¤ÙƒØ¯ Ù‚Ø§Ø¦Ù…Ø© INCI Ø§Ù„Ø®Ø§ØµØ© Ø¨Ø§Ù„Ø¯ÙØ¹Ø© Ù‚Ø¨Ù„ Ø§Ù„Ù…ÙˆØ§ÙÙ‚Ø©" },
        { "label": "ÙˆØ«Ø§Ø¦Ù‚ Ø§Ù„Ø¯ÙØ¹Ø©", "value": "COA ÙˆSDS ÙˆØ¨ÙŠØ§Ù† INCI" },
        { "label": "Ø§Ù„ØªØºÙ„ÙŠÙ / Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰", "value": "Ø¨Ø±Ø·Ù…Ø§Ù†Ø§Øª/Ø£ÙƒÙŠØ§Ø³ Ø¹Ø§Ø²Ù„Ø©Ø› ÙŠØ¤ÙƒØ¯ ÙÙŠ Ø§Ù„Ø¹Ø±Ø¶" }
      ],
      "es": [
        { "label": "FÃ³rmula / receta", "value": "INCI especÃ­fico del lote confirmado antes de aprobar" },
        { "label": "Documentos del lote", "value": "COA, FDS y declaraciÃ³n INCI" },
        { "label": "Envase / mÃ­nimo", "value": "Tarros/bolsas barrera; confirmar en presupuesto" }
      ]
    }
  }
];

export function getProduct(slug: string): Product | undefined { return PRODUCTS.find(p => p.slug === slug); }
