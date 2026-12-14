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
      "fr": "Huiles végétales",
      "ar": "زيوت نباتية",
      "es": "Aceites vegetales"
    },
    "name": {
      "en": "Argan Oil",
      "fr": "Huile d’argan pour votre marque",
      "ar": "زيت الأركان لعلامتك التجارية",
      "es": "Aceite de argán para tu marca"
    },
    "shortDesc": {
      "en": "Plan a face, hair or body oil under your own label.",
      "fr": "Préparez une huile visage, cheveux ou corps sous votre marque.",
      "ar": "خطط لزيت الوجه أو الشعر أو الجسم باسم علامتك.",
      "es": "Planifica un aceite facial, capilar o corporal con tu marca."
    },
    "description": {
      "en": "Choose the cosmetic grade, intended application and bottle before approving a sample. Ask for the ingredient declaration, oxidation specification and any applicable organic certificate; agree the closure, fill volume and label before ordering.",
      "fr": "Choisissez le grade cosmétique, l’usage et le flacon avant de valider un échantillon. Demandez la déclaration des ingrédients, les critères d’oxydation et le certificat biologique applicable ; convenez de la fermeture, du volume et de l’étiquette.",
      "ar": "اختر الدرجة التجميلية والاستعمال والعبوة قبل اعتماد العينة. اطلب بيان المكونات ومواصفات الأكسدة والشهادة العضوية عند انطباقها، وحدد الغطاء والحجم والملصق.",
      "es": "Elige el grado cosmético, el uso y el frasco antes de aprobar una muestra. Solicita la declaración de ingredientes, los criterios de oxidación y el certificado ecológico aplicable; acuerda el cierre, volumen y etiqueta."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "الحد الأدنى حسب العرض",
      "es": "Mínimo según presupuesto"
    },
    "packaging": {
      "en": "Dropper or pump bottle; size and closure subject to quotation.",
      "fr": "Flacon compte-gouttes ou pompe ; taille et fermeture sur devis.",
      "ar": "عبوة بقطارة أو مضخة؛ الحجم والغطاء حسب العرض.",
      "es": "Frasco con gotero o bomba; tamaño y cierre según presupuesto."
    },
    "benefits": {
      "en": [
        "Choose face, hair or body positioning.",
        "Compare virgin and deodorized grades if offered.",
        "Check bottle compatibility and oxidation limits."
      ],
      "fr": [
        "Définir le positionnement visage, cheveux ou corps.",
        "Comparer les grades vierge et désodorisé si disponibles.",
        "Vérifier le flacon et les limites d’oxydation."
      ],
      "ar": [
        "حدد استعمال الوجه أو الشعر أو الجسم.",
        "قارن الدرجة البكر والمنزوعة الرائحة إن توفرت.",
        "تحقق من توافق العبوة وحدود الأكسدة."
      ],
      "es": [
        "Define el uso facial, capilar o corporal.",
        "Compara grados virgen y desodorizado si existen.",
        "Comprueba la compatibilidad del frasco y la oxidación."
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
          "value": "À confirmer sur échantillon validé"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "À confirmer sur devis écrit"
        }
      ],
      "ar": [
        {
          "label": "التركيبة / الدرجة",
          "value": "تؤكد بالعينة المعتمدة"
        },
        {
          "label": "وثائق الدفعة",
          "value": "اطلب الوثائق المناسبة"
        },
        {
          "label": "التغليف / الحد الأدنى",
          "value": "يؤكد في عرض مكتوب"
        }
      ],
      "es": [
        {
          "label": "Fórmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mínimo",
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
      "ar": "العناية بالوجه",
      "es": "Cuidado facial"
    },
    "name": {
      "en": "Prickly pear seed oil",
      "fr": "Huile de pépins de figue de Barbarie — marque privée",
      "ar": "زيت بذور التين الشوكي بعلامتك الخاصة",
      "es": "Aceite de semilla de higo chumbo"
    },
    "shortDesc": {
      "en": "Develop a premium face-oil reference with a clear ingredient identity.",
      "fr": "Développez une huile visage premium à l’identité clairement définie.",
      "ar": "طور زيتاً مميزاً للوجه بهوية مكونات واضحة.",
      "es": "Desarrolla un aceite facial premium con identidad clara."
    },
    "description": {
      "en": "Specify whether you need pure seed oil or a finished oil blend. Before approving packaging, compare the sample, ingredient declaration, extraction method and batch analysis. Agree the actual volume and label claims for your market.",
      "fr": "Précisez si vous souhaitez une huile de pépins pure ou un mélange fini. Comparez l’échantillon, la liste d’ingrédients, la méthode d’extraction et l’analyse du lot. Validez le volume et les allégations de l’étiquette.",
      "ar": "حدد ما إذا كنت تحتاج زيت البذور الخالص أو خليطاً نهائياً. قارن العينة وبيان المكونات وطريقة الاستخلاص وتحليل الدفعة، واعتمد الحجم وادعاءات الملصق.",
      "es": "Aclara si necesitas aceite puro de semillas o una mezcla terminada. Compara la muestra, ingredientes, extracción y análisis del lote; aprueba el volumen y las declaraciones de la etiqueta."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "الحد الأدنى حسب العرض",
      "es": "Mínimo según presupuesto"
    },
    "packaging": {
      "en": "Small-format bottle; actual capacity and closure agreed in the brief.",
      "fr": "Petit flacon ; capacité et fermeture à valider dans le cahier des charges.",
      "ar": "عبوة صغيرة؛ السعة والغطاء يحددان في الطلب.",
      "es": "Frasco pequeño; capacidad y cierre acordados en el proyecto."
    },
    "benefits": {
      "en": [
        "Confirm seed oil rather than fruit macerate.",
        "Approve a sample and light-protective packaging.",
        "Agree claims supported by the supplied documents."
      ],
      "fr": [
        "Confirmer l’huile de pépins plutôt qu’un macérat.",
        "Valider un échantillon et un flacon protecteur.",
        "Valider les allégations documentées."
      ],
      "ar": [
        "تحقق من أنه زيت البذور وليس منقوع الثمار.",
        "اعتمد العينة والعبوة الحامية من الضوء.",
        "اعتمد الادعاءات المدعومة بالوثائق."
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
          "value": "À confirmer sur échantillon validé"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "À confirmer sur devis écrit"
        }
      ],
      "ar": [
        {
          "label": "التركيبة / الدرجة",
          "value": "تؤكد بالعينة المعتمدة"
        },
        {
          "label": "وثائق الدفعة",
          "value": "اطلب الوثائق المناسبة"
        },
        {
          "label": "التغليف / الحد الأدنى",
          "value": "يؤكد في عرض مكتوب"
        }
      ],
      "es": [
        {
          "label": "Fórmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mínimo",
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
      "ar": "العناية بالجسم",
      "es": "Cuidado corporal"
    },
    "name": {
      "en": "Beldi black soap",
      "fr": "Savon noir beldi — marque privée",
      "ar": "الصابون البلدي بعلامتك الخاصة",
      "es": "Jabón negro beldi"
    },
    "shortDesc": {
      "en": "Create a branded cleansing paste for a body-care or hammam collection.",
      "fr": "Créez une pâte nettoyante à votre marque pour le corps ou le hammam.",
      "ar": "طور معجون تنظيف باسم علامتك للعناية بالجسم أو الحمام.",
      "es": "Crea una pasta limpiadora de marca para cuerpo o hammam."
    },
    "description": {
      "en": "Start with the intended ritual and jar format. Request the actual formula, pH specification, scent options and stability information. Approve a sample and instructions before label printing; avoid claims that mechanical exfoliation treats medical conditions.",
      "fr": "Partez du rituel visé et du format de pot. Demandez la formule, le pH, les parfums disponibles et les données de stabilité. Validez l’échantillon et les instructions avant impression ; évitez les allégations médicales.",
      "ar": "ابدأ بتحديد الطقس المقصود والعبوة. اطلب التركيبة ومواصفة الحموضة والروائح المتاحة والثبات. اعتمد العينة وتعليمات الاستعمال قبل الطباعة وتجنب الادعاءات الطبية.",
      "es": "Parte del ritual y del formato de tarro. Solicita fórmula, pH, aromas y estabilidad. Aprueba la muestra e instrucciones antes de imprimir; evita afirmaciones médicas."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "الحد الأدنى حسب العرض",
      "es": "Mínimo según presupuesto"
    },
    "packaging": {
      "en": "Jar or other suitable paste container; confirm sizes and seals.",
      "fr": "Pot ou contenant pour pâte ; formats et scellés à confirmer.",
      "ar": "عبوة مناسبة للمعجون؛ الأحجام والأختام للتأكيد.",
      "es": "Tarro u otro envase para pasta; confirma tamaños y sellos."
    },
    "benefits": {
      "en": [
        "Agree texture and scent before ordering.",
        "Check closure and jar compatibility.",
        "Prepare appropriate body-use instructions."
      ],
      "fr": [
        "Valider texture et parfum.",
        "Vérifier le pot et sa fermeture.",
        "Préparer les instructions d’usage corporel."
      ],
      "ar": [
        "اعتمد القوام والرائحة.",
        "تحقق من توافق العبوة والغطاء.",
        "جهز تعليمات استعمال الجسم."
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
          "value": "À confirmer sur échantillon validé"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "À confirmer sur devis écrit"
        }
      ],
      "ar": [
        {
          "label": "التركيبة / الدرجة",
          "value": "تؤكد بالعينة المعتمدة"
        },
        {
          "label": "وثائق الدفعة",
          "value": "اطلب الوثائق المناسبة"
        },
        {
          "label": "التغليف / الحد الأدنى",
          "value": "يؤكد في عرض مكتوب"
        }
      ],
      "es": [
        {
          "label": "Fórmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mínimo",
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
      "ar": "الحمام والسبا",
      "es": "Hammam y spa"
    },
    "name": {
      "en": "Ghassoul clay for your brand",
      "fr": "Argile ghassoul pour votre marque",
      "ar": "الغاسول لعلامتك التجارية",
      "es": "Arcilla ghassoul para tu marca"
    },
    "shortDesc": {
      "en": "Plan a dry clay mask or hammam product with your own packaging.",
      "fr": "Préparez un masque d’argile sèche ou un produit hammam à votre marque.",
      "ar": "خطط لقناع طيني جاف أو منتج حمام باسم علامتك.",
      "es": "Planifica una mascarilla de arcilla seca o producto de hammam con tu marca."
    },
    "description": {
      "en": "Define the physical format and whether the customer will mix it before use. Confirm mineral identity, particle size, contaminant testing and packaging that limits moisture. A ready-mixed mask is a separate formulation and requires its own validation.",
      "fr": "Définissez le format et si le client doit le mélanger avant usage. Confirmez l’identité minérale, la granulométrie, les contaminants et la protection contre l’humidité. Un masque prêt à l’emploi est une formule distincte à valider.",
      "ar": "حدد الشكل وما إذا كان المستخدم سيخلطه قبل الاستعمال. تحقق من الهوية المعدنية والنعومة واختبارات الملوثات والحماية من الرطوبة. القناع الجاهز تركيبة مستقلة تحتاج اعتماداً خاصاً.",
      "es": "Define el formato y si el cliente lo mezclará antes de usar. Confirma identidad mineral, tamaño de partícula, contaminantes y protección de humedad. Una mascarilla preparada requiere validación propia."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "الحد الأدنى حسب العرض",
      "es": "Mínimo según presupuesto"
    },
    "packaging": {
      "en": "Pouch or jar for dry material; actual packaging confirmed in quote.",
      "fr": "Sachet ou pot pour matière sèche ; emballage confirmé sur devis.",
      "ar": "كيس أو عبوة للمادة الجافة؛ التغليف حسب العرض.",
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
        "Préciser sec ou prêt à l’emploi.",
        "Valider protection contre l’humidité et préparation."
      ],
      "ar": [
        "تحقق من المسحوق أو القطع إن توفرت.",
        "حدد الجاف أو الجاهز للاستعمال.",
        "اعتمد الحماية من الرطوبة وطريقة التحضير."
      ],
      "es": [
        "Confirma polvo o piezas si existen.",
        "Define formato seco o listo para usar.",
        "Aprueba protección de humedad y preparación."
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
          "value": "À confirmer sur échantillon validé"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "À confirmer sur devis écrit"
        }
      ],
      "ar": [
        {
          "label": "التركيبة / الدرجة",
          "value": "تؤكد بالعينة المعتمدة"
        },
        {
          "label": "وثائق الدفعة",
          "value": "اطلب الوثائق المناسبة"
        },
        {
          "label": "التغليف / الحد الأدنى",
          "value": "يؤكد في عرض مكتوب"
        }
      ],
      "es": [
        {
          "label": "Fórmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mínimo",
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
      "ar": "العناية بالوجه",
      "es": "Cuidado facial"
    },
    "name": {
      "en": "Damask rose water",
      "fr": "Eau de rose de Damas — marque privée",
      "ar": "ماء الورد الدمشقي بعلامتك الخاصة",
      "es": "Agua de rosa de Damas"
    },
    "shortDesc": {
      "en": "Develop a floral-water reference for a skincare collection.",
      "fr": "Développez une eau florale pour une gamme de soins.",
      "ar": "طور منتج ماء زهري لمجموعة العناية.",
      "es": "Desarrolla un agua floral para una línea de cuidado."
    },
    "description": {
      "en": "Specify whether you want a single hydrosol or a formulated mist. Confirm ingredient identity, preservation system, microbiological specifications and spray compatibility. Agree the intended use and storage instructions before approving the label.",
      "fr": "Précisez hydrolat seul ou brume formulée. Confirmez l’identité, le système de conservation, les spécifications microbiologiques et la compatibilité du spray. Validez l’usage et le stockage avant l’étiquette.",
      "ar": "حدد هل تريد ماءً مقطراً منفرداً أم رذاذاً مركباً. تحقق من هوية المكونات ونظام الحفظ والمواصفات الميكروبيولوجية وتوافق البخاخ. اعتمد الاستعمال والتخزين قبل الملصق.",
      "es": "Aclara si quieres hidrolato solo o bruma formulada. Confirma identidad, conservación, especificaciones microbiológicas y compatibilidad del pulverizador. Aprueba uso y almacenamiento antes de etiquetar."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "الحد الأدنى حسب العرض",
      "es": "Mínimo según presupuesto"
    },
    "packaging": {
      "en": "Spray bottle; fill volume and storage requirements to confirm.",
      "fr": "Flacon spray ; volume et stockage à confirmer.",
      "ar": "عبوة بخاخ؛ الحجم والتخزين للتأكيد.",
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
        "Vérifier conservation et microbiologie.",
        "Choisir spray et instructions."
      ],
      "ar": [
        "حدد ماءً مقطراً أو رذاذاً نهائياً.",
        "راجع الحفظ والميكروبيولوجيا.",
        "اختر البخاخ والتعليمات."
      ],
      "es": [
        "Confirma hidrolato o bruma.",
        "Revisa conservación y microbiología.",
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
          "value": "À confirmer sur échantillon validé"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "À confirmer sur devis écrit"
        }
      ],
      "ar": [
        {
          "label": "التركيبة / الدرجة",
          "value": "تؤكد بالعينة المعتمدة"
        },
        {
          "label": "وثائق الدفعة",
          "value": "اطلب الوثائق المناسبة"
        },
        {
          "label": "التغليف / الحد الأدنى",
          "value": "يؤكد في عرض مكتوب"
        }
      ],
      "es": [
        {
          "label": "Fórmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mínimo",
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
      "ar": "العناية بالشعر",
      "es": "Cuidado capilar"
    },
    "name": {
      "en": "Sidr powder",
      "fr": "Poudre de sidr — marque privée",
      "ar": "مسحوق السدر بعلامتك الخاصة",
      "es": "Polvo de sidr"
    },
    "shortDesc": {
      "en": "Plan a dry botanical product for a hair-care collection.",
      "fr": "Préparez un produit botanique sec pour une gamme capillaire.",
      "ar": "خطط لمنتج نباتي جاف لمجموعة العناية بالشعر.",
      "es": "Planifica un producto botánico seco para cuidado capilar."
    },
    "description": {
      "en": "Before selecting a hair-wash powder, verify the botanical species, plant part, particle size and contaminant specifications. Decide whether to offer a single ingredient or a validated blend; approve handling, mixing and storage instructions for the actual product.",
      "fr": "Avant de choisir une poudre lavante, vérifiez l’espèce botanique, la partie utilisée, la granulométrie et les contaminants. Définissez ingrédient seul ou mélange validé ; approuvez les instructions de manipulation, mélange et stockage.",
      "ar": "قبل اختيار مسحوق غسل الشعر، تحقق من النوع النباتي والجزء المستعمل والنعومة والملوثات. حدد المكون المنفرد أو الخليط المعتمد، واعتمد تعليمات التحضير والتخزين.",
      "es": "Antes de elegir un polvo de lavado, verifica especie botánica, parte vegetal, tamaño de partícula y contaminantes. Define ingrediente único o mezcla validada; aprueba manipulación, mezcla y almacenamiento."
    },
    "moq": {
      "en": "MOQ confirmed in quote",
      "fr": "Minimum sur devis",
      "ar": "الحد الأدنى حسب العرض",
      "es": "Mínimo según presupuesto"
    },
    "packaging": {
      "en": "Dry-product pouch or jar; format and fill weight confirmed in quote.",
      "fr": "Sachet ou pot sec ; format et poids sur devis.",
      "ar": "كيس أو عبوة جافة؛ الشكل والوزن حسب العرض.",
      "es": "Bolsa o tarro seco; formato y peso según presupuesto."
    },
    "benefits": {
      "en": [
        "Confirm botanical identity before label printing.",
        "Check dry-powder handling and moisture protection.",
        "Agree preparation and storage guidance."
      ],
      "fr": [
        "Confirmer l’identité botanique avant impression.",
        "Vérifier manipulation et protection contre l’humidité.",
        "Valider préparation et stockage."
      ],
      "ar": [
        "تحقق من الهوية النباتية قبل الطباعة.",
        "راجع التعامل مع المسحوق والحماية من الرطوبة.",
        "اعتمد التحضير والتخزين."
      ],
      "es": [
        "Confirma identidad botánica antes de imprimir.",
        "Revisa manejo y protección de humedad.",
        "Acuerda preparación y almacenamiento."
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
          "value": "À confirmer sur échantillon validé"
        },
        {
          "label": "Documents de lot",
          "value": "Demander les documents applicables"
        },
        {
          "label": "Emballage / minimum",
          "value": "À confirmer sur devis écrit"
        }
      ],
      "ar": [
        {
          "label": "التركيبة / الدرجة",
          "value": "تؤكد بالعينة المعتمدة"
        },
        {
          "label": "وثائق الدفعة",
          "value": "اطلب الوثائق المناسبة"
        },
        {
          "label": "التغليف / الحد الأدنى",
          "value": "يؤكد في عرض مكتوب"
        }
      ],
      "es": [
        {
          "label": "Fórmula / grado",
          "value": "Confirmar con muestra aprobada"
        },
        {
          "label": "Documentos del lote",
          "value": "Solicitar documentos aplicables"
        },
        {
          "label": "Envase / mínimo",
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
      "ar": "الزيوت النباتية",
      "es": "Aceites botánicos"
    },
    "name": {
      "en": "Cyperus Rotundus Oil",
      "fr": "Huile de Cyperus Rotundus — marque privée",
      "ar": "زيت السعد (Cyperus Rotundus)",
      "es": "Aceite de Cyperus Rotundus"
    },
    "shortDesc": {
      "en": "Botanical cosmetic oil for specialized body-care and soothing skin-oil collections.",
      "fr": "Huile cosmétique botanique pour gammes spécialisées de soins du corps.",
      "ar": "زيت نباتي تجميلي مخصص لمجموعات العناية بالجسم والبشرة.",
      "es": "Aceite cosmético botánico para líneas especializadas de cuidado corporal."
    },
    "description": {
      "en": "Cyperus Rotundus Oil (nutgrass rhizome oil) is supplied as a specialized botanical oil for brands developing targeted body-care and post-care cosmetic lines. The exact extraction or carrier-oil preparation method (pure oil, infused oil, or formulated cosmetic oil) is confirmed per batch specification and sample approval.",
      "fr": "L'huile de Cyperus Rotundus est proposée comme ingrédient botanique pour les marques développant des soins corporels ciblés. Le mode de préparation exact (huile pure, macérat ou huile cosmétique formulée) est confirmé sur fiche technique et échantillon.",
      "ar": "يُقدَّم زيت السعد (Cyperus Rotundus) كمكون نباتي للعلامات التجارية التي تطور مستحضرات العناية بالجسم. يتم تأكيد طريقة الاستخلاص أو التحضير الفعلية في المواصفات الفنية وعينة الموافقة.",
      "es": "El aceite de Cyperus Rotundus se suministra como ingrediente botánico para marcas que desarrollan líneas de cuidado corporal. El método exacto de extracción o preparación se confirma en la ficha técnica y muestra aprobada."
    },
    "benefits": {
      "en": [
        "Targeted body-care oil serums and post-care routines",
        "Botanical oil blends with argan or sweet almond carrier oils",
        "Custom-labeled retail dropper bottles for specialist beauty lines"
      ],
      "fr": [
        "Sérums corporels ciblés et routines de soin après-épilation",
        "Mélanges botaniques avec huiles d'argan ou d'amande douce",
        "Flacons compte-gouttes étiquetés pour gammes spécialisées"
      ],
      "ar": [
        "زيوت العناية بالجسم وروتين ما بعد العناية بالبشرة",
        "خلطات نباتية مع زيت الأركان أو الزيوت الحاملة",
        "قوارير قطارة بملصق خاص لمجموعات التجميل المتخصصة"
      ],
      "es": [
        "Aceites corporales específicos y rutinas de cuidado cutáneo",
        "Mezclas botánicas con aceite de argán o aceites portadores",
        "Frascos cuentagotas con etiqueta propia para líneas especializadas"
      ]
    },
    "packaging": {
      "en": "Amber glass dropper bottles, custom printed labels and outer cartons; MOQ confirmed per format.",
      "fr": "Flacons verre ambré avec pipette, étiquettes personnalisées et étuis ; MOQ confirmé selon format.",
      "ar": "قوارير زجاجية عنبرية بقطارة وملصقات مخصصة وعلب خارجية؛ يؤكد الحد الأدنى حسب العبوة.",
      "es": "Frascos de vidrio ámbar con cuentagotas, etiquetas personalizadas y estuches; MOQ confirmado por formato."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "يؤكد في عرض السعر", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Botanical identity", "value": "Cyperus rotundus (confirm preparation method on TDS)" },
        { "label": "Batch documents", "value": "COA, SDS & INCI declaration" },
        { "label": "Packaging / MOQ", "value": "Confirm in written quotation" }
      ],
      "fr": [
        { "label": "Identité botanique", "value": "Cyperus rotundus (méthode confirmée sur fiche)" },
        { "label": "Documents du lot", "value": "COA, FDS et déclaration INCI" },
        { "label": "Conditionnement / MOQ", "value": "Confirmé sur devis écrit" }
      ],
      "ar": [
        { "label": "الهوية النباتية", "value": "Cyperus rotundus (تُؤكد طريقة التحضير في الورقة الفنية)" },
        { "label": "وثائق الدفعة", "value": "COA وSDS وبيان INCI" },
        { "label": "التغليف / الحد الأدنى", "value": "يؤكد في عرض مكتوب" }
      ],
      "es": [
        { "label": "Identidad botánica", "value": "Cyperus rotundus (método confirmado en ficha)" },
        { "label": "Documentos del lote", "value": "COA, FDS y declaración INCI" },
        { "label": "Envase / mínimo", "value": "Confirmar en presupuesto escrito" }
      ]
    }
  },
  {
    "slug": "aker-fassi-clay-pot",
    "image": "aker-fassi-clay-pot",
    "collection": "hammam",
    "category": {
      "en": "Traditional Moroccan Beauty",
      "fr": "Beauté traditionnelle marocaine",
      "ar": "الجمال المغربي التقليدي",
      "es": "Belleza tradicional marroquí"
    },
    "name": {
      "en": "Moroccan Aker Fassi Clay Pot",
      "fr": "Pot d'argile Aker Fassi (Matliya) — marque privée",
      "ar": "طاجين العكر الفاسي (المطلية)",
      "es": "Cuenco de arcilla Aker Fassi (Matliya)"
    },
    "shortDesc": {
      "en": "Traditional Moroccan Matliya terracotta clay pot format for heritage cosmetic collections and gift sets.",
      "fr": "Pot traditionnel marocain Matliya en terre cuite pour collections patrimoniales et coffrets.",
      "ar": "وعاء فخاري مغربي تقليدي (المطلية) لمجموعات التجميل التراثية وصناديق الهدايا.",
      "es": "Cuenco tradicional marroquí Matliya de barro cocido para colecciones y estuches de regalo."
    },
    "description": {
      "en": "The Moroccan Matliya is a traditional handcrafted terracotta clay dish associated with Aker Fassi rituals. Available for heritage-inspired beauty brands and curated gift sets. Whether supplied with natural pigment coating or as a finished vessel, exact pigment composition and cosmetic suitability are verified per batch.",
      "fr": "La Matliya marocaine est une coupelle artisanale en terre cuite associée aux rituels d'Aker Fassi. Idéale pour les coffrets cadeaux et marques patrimoniales. La composition exacte du pigment et l'usage cosmétique sont vérifiés par lot.",
      "ar": "المطلية المغربية وعاء فخاري تقليدي يرتبط بطقوس العكر الفاسي، مثالي للعلامات التجارية التراثية ومجموعات الهدايا. يتم التحقق من تركيبة الصبغة والملاءمة التجميلية لكل دفعة.",
      "es": "La Matliya marroquí es un cuenco artesanal de terracota vinculado a los rituales de Aker Fassi, ideal para colecciones de herencia y estuches de regalo. La composición exacta del pigmento se verifica por lote."
    },
    "benefits": {
      "en": [
        "Heritage Moroccan beauty gift boxes and discovery sets",
        "Traditional hammam and spa retail assortments",
        "Custom-boxed artisan presentation with brand sleeves"
      ],
      "fr": [
        "Coffrets cadeaux beauté marocaine et sets découverte",
        "Assortiments hammam et spa pour la vente au détail",
        "Présentation artisanale en boîte personnalisée"
      ],
      "ar": [
        "صناديق هدايا الجمال المغربي التقليدي ومجموعات الاكتشاف",
        "تشكيلات الحمام والسبا للبيع بالتجزئة",
        "تغليف حرفي بعلب وأكمام تحمل شعار العلامة التجارية"
      ],
      "es": [
        "Estuches de regalo de belleza marroquí tradicional",
        "Surtidos de hammam y spa para venta minorista",
        "Presentación artesanal en cajas personalizadas"
      ]
    },
    "packaging": {
      "en": "Protective individual wrapping, custom branded boxes, belly bands and gift-set inserts.",
      "fr": "Emballage individuel protecteur, boîtes personnalisées, bandeaux et calages coffret.",
      "ar": "تغليف فردي واقٍ وعلب مخصصة وأشرطة علامة تجارية وحشوات هدايا.",
      "es": "Envoltorio individual protector, cajas personalizadas y fajines de marca."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "يؤكد في عرض السعر", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Vessel material", "value": "Handcrafted Moroccan terracotta clay" },
        { "label": "Pigment / suitability", "value": "Verified per batch before cosmetic claims" },
        { "label": "Packaging / MOQ", "value": "Confirm in written quotation" }
      ],
      "fr": [
        { "label": "Matériau", "value": "Terre cuite artisanale marocaine" },
        { "label": "Pigment / usage", "value": "Vérifié par lot avant toute allégation" },
        { "label": "Conditionnement / MOQ", "value": "Confirmé sur devis écrit" }
      ],
      "ar": [
        { "label": "مادة الوعاء", "value": "فخار مغربي تقليدي مصنوع يدويًا" },
        { "label": "الصبغة / الملاءمة", "value": "تُتحقق لكل دفعة قبل أي ادعاء تجميلي" },
        { "label": "التغليف / الحد الأدنى", "value": "يؤكد في عرض مكتوب" }
      ],
      "es": [
        { "label": "Material", "value": "Barro cocido artesanal marroquí" },
        { "label": "Pigmento / uso", "value": "Verificado por lote antes de declarar uso" },
        { "label": "Envase / mínimo", "value": "Confirmar en presupuesto escrito" }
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
      "ar": "الحمام والسبا",
      "es": "Hammam y Spa"
    },
    "name": {
      "en": "Moroccan Kessa Exfoliating Glove",
      "fr": "Gant Kessa exfoliant marocain — marque privée",
      "ar": "ليفة الكيسة المغربية للتقشير",
      "es": "Guante exfoliante marroquí Kessa"
    },
    "shortDesc": {
      "en": "Traditional Moroccan hammam exfoliating glove with custom branded cuff and retail packaging.",
      "fr": "Gant de gommage traditionnel du hammam avec manchette personnalisée et emballage retail.",
      "ar": "قفاز تقشير مغربي تقليدي للحمام مع شريط مطرز أو مطبوع بشعار العلامة التجارية.",
      "es": "Guante exfoliante tradicional de hammam con puño personalizado y envase minorista."
    },
    "description": {
      "en": "The Moroccan Kessa glove is a woven exfoliating mitt designed for mechanical skin exfoliation during traditional hammam rituals, pairing naturally with Moroccan Black Soap and Ghassoul clay. Supplied with custom-branded elastic cuffs in multiple colors for spas and private-label body-care sets.",
      "fr": "Le gant Kessa marocain est un gant tissé conçu pour l'exfoliation mécanique lors du rituel du hammam, en complément du savon noir et du ghassoul. Disponible avec manchette personnalisée en plusieurs coloris.",
      "ar": "قفاز الكيسة المغربي هو قفاز منسوج مخصص للتقشير الميكانيكي خلال طقوس الحمام المغربي، ويتكامل مع الصابون البلدي والغاسول. متوفر بألوان متعددة مع شريط مخصص بشعار علامتك.",
      "es": "El guante Kessa marroquí es un guante tejido para exfoliación mecánica en el ritual del hammam, ideal junto al jabón negro y el ghassoul. Disponible en varios colores con puño personalizado."
    },
    "benefits": {
      "en": [
        "Mechanical exfoliation following Moroccan Black Soap application",
        "Professional spa and hammam treatment menus",
        "Branded hammam gift sets paired with Black Soap and Ghassoul"
      ],
      "fr": [
        "Exfoliation mécanique après application du savon noir marocain",
        "Protocoles professionnels de spas et hammams",
        "Coffrets hammam associés au savon noir et au ghassoul"
      ],
      "ar": [
        "التقشير الميكانيكي بعد استخدام الصابون البلدي المغربي",
        "برامج السبا والحمامات الاحترافية",
        "مجموعات هدايا الحمام مع الصابون البلدي والغاسول"
      ],
      "es": [
        "Exfoliación mecánica tras aplicar jabón negro marroquí",
        "Tratamientos profesionales de spa y hammam",
        "Estuches de regalo combinados con jabón negro y ghassoul"
      ]
    },
    "packaging": {
      "en": "Custom logo woven/printed cuff, individual polybag or kraft sleeve, and hammam gift-box pairing.",
      "fr": "Manchette logo tissée/imprimée, pochette individuelle ou fourreau kraft, et coffrets hammam.",
      "ar": "شريط معصم بشعار مخصص، تغليف فردي أو غلاف كرافت، وتجهيز صناديق الحمام.",
      "es": "Puño con logotipo personalizado, bolsa individual o funda kraft, y estuches de hammam."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "يؤكد في عرض السعر", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Function", "value": "Mechanical exfoliation (non-therapeutic)" },
        { "label": "Textile composition", "value": "Confirmed per batch specification" },
        { "label": "Branding / MOQ", "value": "Custom cuff logo; confirm MOQ in quote" }
      ],
      "fr": [
        { "label": "Fonction", "value": "Exfoliation mécanique (non thérapeutique)" },
        { "label": "Composition textile", "value": "Confirmée sur fiche technique" },
        { "label": "Personnalisation / MOQ", "value": "Logo sur manchette ; MOQ sur devis" }
      ],
      "ar": [
        { "label": "الوظيفة", "value": "تقشير ميكانيكي (غير علاجي)" },
        { "label": "تركيبة النسيج", "value": "تُؤكد في مواصفات الدفعة" },
        { "label": "التخصيص / الحد الأدنى", "value": "شعار على المعصم؛ يؤكد في عرض السعر" }
      ],
      "es": [
        { "label": "Función", "value": "Exfoliación mecánica (no terapéutica)" },
        { "label": "Composición textil", "value": "Confirmada por lote" },
        { "label": "Marca / mínimo", "value": "Logotipo en el puño; mínimo en presupuesto" }
      ]
    }
  },
  {
    "slug": "blue-nila",
    "image": "blue-nila",
    "collection": "hammam",
    "category": {
      "en": "Traditional Moroccan Beauty",
      "fr": "Beauté traditionnelle marocaine",
      "ar": "الجمال المغربي التقليدي",
      "es": "Belleza tradicional marroquí"
    },
    "name": {
      "en": "Moroccan Blue Nila — Powder & Stone",
      "fr": "Nila bleue marocaine (Poudre & Pierre) — marque privée",
      "ar": "النيلة الزرقاء المغربية (مسحوق وحجر)",
      "es": "Nila azul marroquí (Polvo y Piedra)"
    },
    "shortDesc": {
      "en": "Moroccan Blue Nila supplied in both fine powder and raw stone formats with custom private-label packaging.",
      "fr": "Nila bleue marocaine disponible en poudre fine et en pierre brute avec emballage marque privée.",
      "ar": "النيلة الزرقاء المغربية متوفرة بصيغة مسحوق ناعم وأحجار خام مع تغليف علامة تجارية خاصة.",
      "es": "Nila azul marroquí en formato polvo fino y piedra bruta con envase de marca propia."
    },
    "description": {
      "en": "Moroccan Blue Nila is supplied in two distinct commercial formats—fine Powder and raw Stone—for brands developing traditional hammam masks and heritage body-care lines. Because products sold as Nila vary in composition, exact ingredient identity and cosmetic suitability are verified per batch before private-label production.",
      "fr": "La Nila bleue marocaine est proposée en deux formats distincts — Poudre fine et Pierre brute — pour les marques développant des masques et soins du hammam. La composition exacte et la conformité cosmétique sont vérifiées par lot.",
      "ar": "تُوفَّر النيلة الزرقاء المغربية بصيغتين: مسحوق ناعم وحجر خام، للعلامات التجارية التي تطور أقنعة الحمام ومستحضرات العناية بالجسم. يتم التحقق من التركيبة الفعلية والملاءمة التجميلية لكل دفعة.",
      "es": "La Nila azul marroquí se suministra en dos formatos — Polvo fino y Piedra bruta — para líneas de hammam y cuidado corporal. La identidad exacta del ingrediente y su idoneidad cosmética se verifican por lote."
    },
    "benefits": {
      "en": [
        "Traditional hammam body and face mask formulations",
        "Powder-filled retail jars or moisture-barrier pouches",
        "Raw stone format for artisan and heritage-led collections"
      ],
      "fr": [
        "Formulations de masques corporels et visage pour le hammam",
        "Pots scellés ou sachets barrière pour la poudre",
        "Format pierre brute pour collections artisanales"
      ],
      "ar": [
        "تركيبات أقنعة الجسم والوجه التقليدية للحمام",
        "برطمانات محكمة الإغلاق أو أكياس عازلة للرطوبة للمسحوق",
        "صيغة الحجر الخام للمجموعات التراثية والحرفية"
      ],
      "es": [
        "Fórmulas de mascarillas corporales y faciales para hammam",
        "Tarros sellados o bolsas barrera para formato polvo",
        "Formato piedra bruta para colecciones artesanales"
      ]
    },
    "packaging": {
      "en": "Opaque/dark moisture-barrier jars, stand-up pouches, or custom boxes; MOQ confirmed per format.",
      "fr": "Pots opaques barrière à l'humidité, sachets stand-up ou boîtes personnalisées ; MOQ sur devis.",
      "ar": "برطمانات معتمة عازلة للرطوبة أو أكياس قائمة أو علب مخصصة؛ يؤكد الحد الأدنى حسب الصيغة.",
      "es": "Tarros opacos antihumedad, bolsas stand-up o cajas personalizadas; mínimo confirmado por formato."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "يؤكد في عرض السعر", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Available formats", "value": "Powder (fine) & Stone (raw chunks)" },
        { "label": "Ingredient identity", "value": "Verified per batch (COA / SDS)" },
        { "label": "Packaging / MOQ", "value": "Moisture-barrier jars or pouches; confirm in quote" }
      ],
      "fr": [
        { "label": "Formats disponibles", "value": "Poudre fine & Pierre brute" },
        { "label": "Identité ingrédient", "value": "Vérifiée par lot (COA / FDS)" },
        { "label": "Conditionnement / MOQ", "value": "Pots ou sachets barrière ; confirmé sur devis" }
      ],
      "ar": [
        { "label": "الصيغ المتوفرة", "value": "مسحوق ناعم وحجر خام" },
        { "label": "هوية المكون", "value": "تُتحقق لكل دفعة (COA / SDS)" },
        { "label": "التغليف / الحد الأدنى", "value": "برطمانات أو أكياس عازلة؛ يؤكد في العرض" }
      ],
      "es": [
        { "label": "Formatos disponibles", "value": "Polvo fino y Piedra bruta" },
        { "label": "Identidad del ingrediente", "value": "Verificada por lote (COA / FDS)" },
        { "label": "Envase / mínimo", "value": "Tarros o bolsas barrera; confirmar en presupuesto" }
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
      "ar": "العطور الصلبة",
      "es": "Fragancias sólidas"
    },
    "name": {
      "en": "Moroccan Solid Musk Bars",
      "fr": "Carrés de musc solide marocains — marque privée",
      "ar": "مكعبات المسك الصلب المغربي",
      "es": "Pastillas de almizcle sólido marroquíes"
    },
    "shortDesc": {
      "en": "Moroccan solid fragrance cubes in assorted scents for branded fragrance collections and gift boxes.",
      "fr": "Cubes de parfum solide marocains déclinés en plusieurs senteurs pour coffrets et gammes parfumées.",
      "ar": "مكعبات عطرية صلبة بروائح متنوعة لمجموعات العطور وصناديق الهدايا.",
      "es": "Cubos de fragancia sólida marroquíes en varios aromas para colecciones y estuches de regalo."
    },
    "description": {
      "en": "Moroccan solid musk bars are fragranced solid cubes (distinct from cleansing soap) used in traditional home, linen and personal fragrance assortments. Available in multiple scents and colors—including Amber, Oud, Black Musk, Jasmine, Patchouli, Musk, Rose, Lavender, Lemon and Vanilla—with custom-branded boxes.",
      "fr": "Les carrés de musc solide marocains sont des cubes parfumés (distincts du savon lavant) destinés aux gammes de parfums d'intérieur, linge et coffrets cadeaux. Disponibles en plusieurs senteurs avec boîtes personnalisées.",
      "ar": "مكعبات المسك الصلب المغربي هي مكعبات عطرية صلبة (تختلف عن الصابون المنظف) تُستخدم في مجموعات التعطير وصناديق الهدايا. متوفرة بروائح وألوان متعددة مع علب مخصصة.",
      "es": "Las pastillas de almizcle sólido marroquíes son cubos perfumados (distintos del jabón limpiador) para colecciones de fragancia y estuches de regalo, disponibles en múltiples aromas con cajas personalizadas."
    },
    "benefits": {
      "en": [
        "Branded solid fragrance gift boxes and discovery assortments",
        "Home, wardrobe and linen scenting collections",
        "Specialty Moroccan beauty retail displays"
      ],
      "fr": [
        "Coffrets cadeaux de parfums solides et assortiments découverte",
        "Collections de parfum d'intérieur et de linge",
        "Présentoirs spécialisés pour boutiques beauté"
      ],
      "ar": [
        "صناديق هدايا العطور الصلبة وتشكيلات الاكتشاف",
        "مجموعات تعطير المنزل والخزائن والملابس",
        "عروض البيع بالتجزئة لمستحضرات الجمال المغربية"
      ],
      "es": [
        "Estuches de regalo de fragancia sólida y surtidos",
        "Colecciones de ambientación para hogar y ropa",
        "Expositores minoristas de belleza marroquí"
      ]
    },
    "packaging": {
      "en": "Individual cellophane/paper wrap, custom printed rigid boxes and multi-cube gift sets.",
      "fr": "Emballage individuel, boîtes rigides imprimées et coffrets multi-cubes.",
      "ar": "تغليف فردي، علب مطبوعة مخصصة، ومجموعات هدايا متعددة المكعبات.",
      "es": "Envoltorio individual, cajas rígidas impresas y estuches de varios cubos."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "يؤكد في عرض السعر", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Product type", "value": "Solid fragrance bar (not a cleansing soap)" },
        { "label": "Safety / fragrance", "value": "SDS & intended use confirmed per batch" },
        { "label": "Packaging / MOQ", "value": "Custom boxes & gift sets; confirm in quote" }
      ],
      "fr": [
        { "label": "Type de produit", "value": "Parfum solide (non un savon lavant)" },
        { "label": "Sécurité / parfum", "value": "FDS et usage confirmés par lot" },
        { "label": "Conditionnement / MOQ", "value": "Boîtes et coffrets ; confirmé sur devis" }
      ],
      "ar": [
        { "label": "نوع المنتج", "value": "عطر صلب (وليس صابونًا منظفًا)" },
        { "label": "السلامة / العطر", "value": "SDS وإرشادات الاستخدام مؤكدة لكل دفعة" },
        { "label": "التغليف / الحد الأدنى", "value": "علب ومجموعات مخصصة؛ يؤكد في العرض" }
      ],
      "es": [
        { "label": "Tipo de producto", "value": "Fragancia sólida (no es jabón limpiador)" },
        { "label": "Seguridad / aroma", "value": "FDS y uso previstos confirmados por lote" },
        { "label": "Envase / mínimo", "value": "Cajas y estuches; confirmar en presupuesto" }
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
      "ar": "الحمام والسبا",
      "es": "Hammam y Spa"
    },
    "name": {
      "en": "Moroccan Tabrima Hammam Powder",
      "fr": "Poudre Tabrima marocaine du hammam — marque privée",
      "ar": "بودرة التبريمة المغربية للحمام",
      "es": "Polvo Tabrima marroquí de hammam"
    },
    "shortDesc": {
      "en": "Traditional Moroccan botanical hammam body-mask powder for spas and heritage body-care brands.",
      "fr": "Poudre botanique traditionnelle du hammam pour spas et marques de soins corporels.",
      "ar": "مسحوق عشبي تقليدي للحمام المغربي مخصص للسبا وعلامات العناية بالجسم.",
      "es": "Polvo botánico tradicional de hammam para spas y marcas de cuidado corporal."
    },
    "description": {
      "en": "Moroccan Tabrima is a traditional botanical powder blend used in hammam body-mask rituals, typically mixed with Moroccan Black Soap, rose water or warm water. Because Tabrima recipes vary, the exact botanical ingredient list and INCI breakdown are confirmed per batch prior to private-label production.",
      "fr": "La Tabrima marocaine est un mélange traditionnel de poudres végétales utilisé en masque corporel au hammam, généralement délayé avec du savon noir ou de l'eau de rose. La liste INCI exacte est confirmée par lot.",
      "ar": "التبريمة المغربية هي خلطة تقليدية من الأعشاب المطحونة تُستخدم في طقوس الحمام المغربي، وتُخلط عادةً مع الصابون البلدي أو ماء الورد. يتم تأكيد قائمة المكونات الدقيقة لكل دفعة قبل الإنتاج.",
      "es": "La Tabrima marroquí es una mezcla botánica tradicional en polvo para mascarillas corporales de hammam, combinada habitualmente con jabón negro o agua de rosas. La composición exacta se confirma por lote."
    },
    "benefits": {
      "en": [
        "Traditional hammam body-mask treatments mixed with Black Soap or rose water",
        "Professional spa body-wrap and exfoliation rituals",
        "Private-label retail jars and moisture-barrier pouches"
      ],
      "fr": [
        "Masques corporels traditionnels mélangés au savon noir ou à l'eau de rose",
        "Rituels d'enveloppement et gommage en spa professionnel",
        "Pots retail et sachets barrière sous marque privée"
      ],
      "ar": [
        "أقنعة الجسم التقليدية الممزوجة بالصابون البلدي أو ماء الورد",
        "طقوس العناية والتقشير في مراكز السبا الاحترافية",
        "برطمانات وأكياس عازلة للرطوبة بعلامة تجارية خاصة"
      ],
      "es": [
        "Mascarillas corporales tradicionales mezcladas con jabón negro o agua de rosas",
        "Rituales profesionales de spa y envoltura corporal",
        "Tarros minoristas y bolsas barrera de marca propia"
      ]
    },
    "packaging": {
      "en": "Moisture-barrier jars and pouches with custom labels; store in a cool, dry place.",
      "fr": "Pots et sachets barrière à l'humidité avec étiquettes personnalisées ; conserver au sec.",
      "ar": "برطمانات وأكياس عازلة للرطوبة بملصقات مخصصة؛ يُحفظ في مكان بارد وجاف.",
      "es": "Tarros y bolsas antihumedad con etiquetas personalizadas; conservar en lugar seco."
    },
    "moq": { "en": "Confirmed in quotation", "fr": "Confirmé sur devis", "ar": "يؤكد في عرض السعر", "es": "Confirmado en presupuesto" },
    "specs": {
      "en": [
        { "label": "Formula / recipe", "value": "Batch-specific INCI confirmed before approval" },
        { "label": "Batch documents", "value": "COA, SDS & INCI declaration" },
        { "label": "Packaging / MOQ", "value": "Moisture-barrier jars/pouches; confirm in quote" }
      ],
      "fr": [
        { "label": "Formule / recette", "value": "INCI spécifique au lot confirmé avant accord" },
        { "label": "Documents du lot", "value": "COA, FDS et déclaration INCI" },
        { "label": "Conditionnement / MOQ", "value": "Pots/sachets barrière ; confirmé sur devis" }
      ],
      "ar": [
        { "label": "التركيبة / الوصفة", "value": "تُؤكد قائمة INCI الخاصة بالدفعة قبل الموافقة" },
        { "label": "وثائق الدفعة", "value": "COA وSDS وبيان INCI" },
        { "label": "التغليف / الحد الأدنى", "value": "برطمانات/أكياس عازلة؛ يؤكد في العرض" }
      ],
      "es": [
        { "label": "Fórmula / receta", "value": "INCI específico del lote confirmado antes de aprobar" },
        { "label": "Documentos del lote", "value": "COA, FDS y declaración INCI" },
        { "label": "Envase / mínimo", "value": "Tarros/bolsas barrera; confirmar en presupuesto" }
      ]
    }
  }
];

export function getProduct(slug: string): Product | undefined { return PRODUCTS.find(p => p.slug === slug); }
