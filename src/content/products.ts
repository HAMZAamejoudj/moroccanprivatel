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
      "en": "Argan oil for your brand",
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
      "en": "Prickly pear seed oil — private label",
      "fr": "Huile de pépins de figue de Barbarie — marque privée",
      "ar": "زيت بذور التين الشوكي بعلامتك الخاصة",
      "es": "Aceite de semilla de higo chumbo — marca propia"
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
      "en": "Beldi black soap — private label",
      "fr": "Savon noir beldi — marque privée",
      "ar": "الصابون البلدي بعلامتك الخاصة",
      "es": "Jabón negro beldi — marca propia"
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
      "en": "Damask rose water — private label",
      "fr": "Eau de rose de Damas — marque privée",
      "ar": "ماء الورد الدمشقي بعلامتك الخاصة",
      "es": "Agua de rosa de Damas — marca propia"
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
      "en": "Sidr powder — private label",
      "fr": "Poudre de sidr — marque privée",
      "ar": "مسحوق السدر بعلامتك الخاصة",
      "es": "Polvo de sidr — marca propia"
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
  }
];

export function getProduct(slug: string): Product | undefined { return PRODUCTS.find(p => p.slug === slug); }
