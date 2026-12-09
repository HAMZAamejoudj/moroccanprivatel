import type { AssetKey } from './assets';
import type { Locale } from '@/i18n/routing';

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  image: AssetKey;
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
    slug: 'organic-argan-oil',
    image: 'packaging-argan',
    category: {
      en: 'Carrier Oils',
      fr: 'Huiles Végétales',
      ar: 'الزيوت الطبيعية',
      es: 'Aceites Vegetales',
    },
    name: {
      en: '100% Pure Organic Argan Oil',
      fr: 'Huile d’Argan Bio 100% Pure',
      ar: 'زيت الأركان العضوي النقي 100%',
      es: 'Aceite de Argán Orgánico 100% Puro',
    },
    shortDesc: {
      en: 'Cold-pressed, deodorized or virgin cosmetic argan oil sourced directly from women-led cooperatives in Souss-Massa.',
      fr: 'Huile d’argan cosmétique pressée à froid, vierge ou désodorisée, issue de coopératives du Souss-Massa.',
      ar: 'زيت أركان تجميلي معصور على البارد من تعاونيات سوس ماسة، متوفر بكر أو منزوع الرائحة.',
      es: 'Aceite de argán cosmético prensado en frío, virgen o desodorizado, de cooperativas de Souss-Massa.',
    },
    description: {
      en: 'Our flagship cosmetic-grade Moroccan Argan Oil is cold-pressed from unroasted kernels to preserve its high concentration of vitamin E (tocopherols), essential fatty acids (oleic and linoleic), and antioxidants. Supplied with full traceability, batch COA, and SDS documentation for EU, UK, US, and GCC compliance.',
      fr: 'Notre huile d’argan cosmétique phare est pressée à froid à partir d’amandons non torréfiés afin de préserver sa richesse en vitamine E, acides gras essentiels et antioxydants. Livrée avec traçabilité complète, COA et FDS.',
      ar: 'زيت الأركان التجميلي المغربي معصور على البارد من حبات غير محمصة للحفاظ على تركيزه العالي من فيتامين E والأحماض الدهنية الأساسية ومضادات الأكسدة. يُسلّم مع شهادة التحليل (COA) وصحيفة بيانات السلامة (SDS).',
      es: 'Nuestro aceite de argán cosmético se prensa en frío a partir de almendras sin tostar para preservar su vitamina E, ácidos grasos esenciales y antioxidantes. Incluye trazabilidad completa, COA y FDS.',
    },
    moq: {
      en: 'MOQ: 50 units',
      fr: 'MOQ : 50 unités',
      ar: 'الحد الأدنى: 50 وحدة',
      es: 'MOQ: 50 unidades',
    },
    packaging: {
      en: '30 ml, 50 ml, 100 ml amber/frosted glass dropper or pump',
      fr: 'Flacon verre ambré ou dépoli 30 ml, 50 ml, 100 ml (pipette ou pompe)',
      ar: 'قنينات زجاجية 30 مل، 50 مل، 100 مل مع قطارة أو مضخة',
      es: 'Frasco de vidrio ámbar o esmerilado de 30 ml, 50 ml, 100 ml',
    },
    benefits: {
      en: [
        'Deeply nourishes skin barrier without clogging pores (non-comedogenic)',
        'Restores shine, softness, and elasticity to dry or damaged hair',
        'Rich in natural tocopherols and squalene for anti-aging formulations',
        'Available in virgin nutty aroma or gently deodorized neutral finish',
      ],
      fr: [
        'Nourrit intensément la barrière cutanée sans obstruer les pores',
        'Redonne brillance, douceur et élasticité aux cheveux secs ou abîmés',
        'Riche en tocophérols naturels et squalène pour les soins anti-âge',
        'Disponible en version vierge ou désodorisée neutre',
      ],
      ar: [
        'يغذي البشرة بعمق دون سد المسام',
        'يعيد اللمعان والنعومة والمرونة للشعر الجاف والتالف',
        'غني بفيتامين E الطبيعي ومضادات الأكسدة لمكافحة علامات التقدم في السن',
        'متوفر بنسخة بكر طبيعية أو منزوعة الرائحة',
      ],
      es: [
        'Nutre profundamente la barrera cutánea sin obstruir los poros',
        'Devuelve el brillo, suavidad y elasticidad al cabello seco o dañado',
        'Rico en tocoferoles naturales y escualeno para fórmulas antiedad',
        'Disponible en versión virgen o desodorizada neutra',
      ],
    },
    specs: {
      en: [
        { label: 'INCI Name', value: 'Argania Spinosa Kernel Oil' },
        { label: 'Origin', value: 'Souss-Massa, Morocco' },
        { label: 'Extraction', value: 'First Cold Press' },
        { label: 'Certifications', value: 'ECOCERT / USDA Organic / ISO 22716' },
        { label: 'Lead Time', value: '10–15 business days' },
      ],
      fr: [
        { label: 'Nom INCI', value: 'Argania Spinosa Kernel Oil' },
        { label: 'Origine', value: 'Souss-Massa, Maroc' },
        { label: 'Extraction', value: 'Première pression à froid' },
        { label: 'Certifications', value: 'ECOCERT / USDA Organic / ISO 22716' },
        { label: 'Délai', value: '10 à 15 jours ouvrés' },
      ],
      ar: [
        { label: 'الاسم العلمي (INCI)', value: 'Argania Spinosa Kernel Oil' },
        { label: 'المنشأ', value: 'سوس ماسة، المغرب' },
        { label: 'الاستخلاص', value: 'عصر أول على البارد' },
        { label: 'الشهادات', value: 'ECOCERT / USDA Organic / ISO 22716' },
        { label: 'مدة التجهيز', value: '10–15 يوم عمل' },
      ],
      es: [
        { label: 'Nombre INCI', value: 'Argania Spinosa Kernel Oil' },
        { label: 'Origen', value: 'Souss-Massa, Marruecos' },
        { label: 'Extracción', value: 'Primera presión en frío' },
        { label: 'Certificaciones', value: 'ECOCERT / USDA Organic / ISO 22716' },
        { label: 'Plazo', value: '10–15 días hábiles' },
      ],
    },
  },
  {
    slug: 'prickly-pear-seed-oil',
    image: 'prickly-pear',
    category: {
      en: 'Luxury Facial Oils',
      fr: 'Huiles Visage Précieuses',
      ar: 'زيوت الوجه الفاخرة',
      es: 'Aceites Faciales de Lujo',
    },
    name: {
      en: 'Prickly Pear Seed Oil (Elixir)',
      fr: 'Huile de Pépins de Figue de Barbarie',
      ar: 'زيت بذور التين الشوكي',
      es: 'Aceite de Semillas de Higo Chumbo',
    },
    shortDesc: {
      en: 'Ultra-rare anti-aging facial oil rich in vitamin E and linoleic acid, cold-pressed from Moroccan Opuntia ficus-indica seeds.',
      fr: 'Huile anti-âge d’exception riche en vitamine E et acide linoléique, pressée à froid à partir de graines marocaines.',
      ar: 'زيت نادر لمكافحة الشيخوخة غني بفيتامين E وحمض اللينوليك، معصور على البارد من بذور التين الشوكي المغربي.',
      es: 'Aceite antiedad ultra-raro rico en vitamina E y ácido linoleico, prensado en frío en Marruecos.',
    },
    description: {
      en: 'Often called nature’s botanical botox, Moroccan Prickly Pear Seed Oil requires nearly one ton of fruit to produce a single liter of oil. Its exceptionally high tocopherol and phytosterol profile targets fine lines, dark circles, and loss of firmness.',
      fr: 'Surnommée le botox végétal, l’huile de pépins de figue de Barbarie marocaine nécessite près d’une tonne de fruits pour un litre d’huile. Sa richesse exceptionnelle en tocophérols cible rides, cernes et perte de fermeté.',
      ar: 'يُعرف زيت بذور التين الشوكي المغربي بفعاليته العالية في تجديد البشرة، حيث يتطلب إنتاج لتر واحد منه قرابة طن من الثمار. يستهدف الخطوط الدقيقة والهالات السوداء وفقدان المرونة.',
      es: 'Conocido como el bótox vegetal natural, requiere casi una tonelada de frutos por litro. Su alto contenido en tocoferoles y fitoesteroles combate líneas finas, ojeras y flacidez.',
    },
    moq: {
      en: 'MOQ: 50 units',
      fr: 'MOQ : 50 unités',
      ar: 'الحد الأدنى: 50 وحدة',
      es: 'MOQ: 50 unidades',
    },
    packaging: {
      en: '15 ml, 30 ml UV-protected glass dropper with custom box',
      fr: 'Flacon pipette verre anti-UV 15 ml, 30 ml avec étui personnalisé',
      ar: 'قنينات زجاجية 15 مل أو 30 مل بقطارة وعلبة مخصصة',
      es: 'Frasco gotero anti-UV de 15 ml, 30 ml con caja personalizada',
    },
    benefits: {
      en: [
        'Highest natural vitamin E concentration among botanical oils',
        'Visibly brightens under-eye dark circles and evens skin tone',
        'Fast-absorbing dry-touch texture suitable for all skin types',
        'Ideal hero SKU for luxury clean-beauty skincare lines',
      ],
      fr: [
        'Plus forte concentration naturelle en vitamine E parmi les huiles végétales',
        'Éclaircit visiblement les cernes et unifie le teint',
        'Texture sèche à absorption rapide adaptée à tous les types de peau',
        'Référence phare idéale pour les gammes de soins premium',
      ],
      ar: [
        'أعلى تركيز طبيعي لفيتامين E بين الزيوت النباتية',
        'يفتح الهالات السوداء تحت العين ويوحد لون البشرة',
        'ملمس جاف سريع الامتصاص يناسب جميع أنواع البشرة',
        'منتج مثالي للعلامات التجارية الفاخرة للعناية بالبشرة',
      ],
      es: [
        'Mayor concentración natural de vitamina E entre los aceites vegetales',
        'Ilumina visiblemente las ojeras y unifica el tono',
        'Textura seca de rápida absorción apta para todo tipo de piel',
        'Producto estrella ideal para líneas de cosmética premium',
      ],
    },
    specs: {
      en: [
        { label: 'INCI Name', value: 'Opuntia Ficus-Indica Seed Oil' },
        { label: 'Origin', value: 'Sidi Ifni & Ait Baamrane, Morocco' },
        { label: 'Extraction', value: 'Cold-pressed, unrefined' },
        { label: 'Certifications', value: 'ECOCERT / Organic' },
        { label: 'Lead Time', value: '12–15 business days' },
      ],
      fr: [
        { label: 'Nom INCI', value: 'Opuntia Ficus-Indica Seed Oil' },
        { label: 'Origine', value: 'Sidi Ifni & Ait Baamrane, Maroc' },
        { label: 'Extraction', value: 'Pressée à froid, non raffinée' },
        { label: 'Certifications', value: 'ECOCERT / Bio' },
        { label: 'Délai', value: '12 à 15 jours ouvrés' },
      ],
      ar: [
        { label: 'الاسم العلمي (INCI)', value: 'Opuntia Ficus-Indica Seed Oil' },
        { label: 'المنشأ', value: 'سيدي إفني وآيت باعمران، المغرب' },
        { label: 'الاستخلاص', value: 'عصر على البارد، غير مكرر' },
        { label: 'الشهادات', value: 'ECOCERT / عضوي' },
        { label: 'مدة التجهيز', value: '12–15 يوم عمل' },
      ],
      es: [
        { label: 'Nombre INCI', value: 'Opuntia Ficus-Indica Seed Oil' },
        { label: 'Origen', value: 'Sidi Ifni y Ait Baamrane, Marruecos' },
        { label: 'Extracción', value: 'Prensado en frío, sin refinar' },
        { label: 'Certificaciones', value: 'ECOCERT / Orgánico' },
        { label: 'Plazo', value: '12–15 días hábiles' },
      ],
    },
  },
  {
    slug: 'moroccan-black-soap',
    image: 'black-soap',
    category: {
      en: 'Hammam & Body',
      fr: 'Hammam & Corps',
      ar: 'الحمام المغربي والجسم',
      es: 'Hammam y Cuerpo',
    },
    name: {
      en: 'Traditional Moroccan Black Soap (Beldi)',
      fr: 'Savon Noir Marocain Traditionnel (Beldi)',
      ar: 'الصابون البلدي المغربي الأصيل',
      es: 'Jabón Negro Marroquí Tradicional (Beldi)',
    },
    shortDesc: {
      en: 'Authentic olive-oil paste enriched with eucalyptus or argan for gentle enzymatic exfoliation and spa rituals.',
      fr: 'Pâte authentique à l’huile d’olive enrichie à l’eucalyptus ou à l’argan pour une exfoliation douce.',
      ar: 'عجينة زيت الزيتون الأصيلة غنية بالأوكالبتوس أو الأركان لتقشير لطيف وتجربة حمام مغربي متكاملة.',
      es: 'Pasta auténtica de aceite de oliva enriquecida con eucalipto o argán para una exfoliación suave.',
    },
    description: {
      en: 'Crafted from saponified Moroccan olive oil and crushed black olives, our Beldi Black Soap prepares the skin for deep exfoliation with a Kessa glove. Available in classic unscented, eucalyptus, rose, or argan-infused variants.',
      fr: 'Élaboré à partir d’huile d’olive marocaine saponifiée et d’olives noires broyées, notre savon noir Beldi prépare la peau au gommage au gant Kessa. Disponible nature, eucalyptus, rose ou argan.',
      ar: 'مصنوع من زيت الزيتون المغربي المصبن والزيتون الأسود، يهيئ الصابون البلدي البشرة للتقشير العميق بليفة الكيس. متوفر طبيعي أو بالأوكالبتوس أو الورد أو الأركان.',
      es: 'Elaborado con aceite de oliva marroquí saponificado y aceitunas negras trituradas, prepara la piel para la exfoliación con guante Kessa. Disponible natural, eucalipto, rosa o argán.',
    },
    moq: {
      en: 'MOQ: 100 units',
      fr: 'MOQ : 100 unités',
      ar: 'الحد الأدنى: 100 وحدة',
      es: 'MOQ: 100 unidades',
    },
    packaging: {
      en: '200 g, 250 g, 500 gPET or glass jar with custom lid & label',
      fr: 'Pot PET ou verre 200 g, 250 g, 500 g avec étiquette personnalisée',
      ar: 'عبوات 200 غ، 250 غ، 500 غ من الزجاج أو PET مع ملصق مخصص',
      es: 'Tarro PET o vidrio de 200 g, 250 g, 500 g con etiqueta personalizada',
    },
    benefits: {
      en: [
        'Softens dead skin cells without harsh abrasive microbeads',
        'Rich in vitamin E and olive polyphenols to keep skin supple',
        'Custom fragrance options: Eucalyptus, Damask Rose, Orange Blossom, Argan',
        'Ready for spa, hammam, and retail body-care collections',
      ],
      fr: [
        'Ramollit les cellules mortes sans microbilles abrasives',
        'Riche en vitamine E et polyphénols d’olive pour une peau souple',
        'Parfums sur mesure : Eucalyptus, Rose de Damas, Fleur d’Oranger, Argan',
        'Idéal pour les spas, hammams et gammes corps',
      ],
      ar: [
        'يزيل الخلايا الميتة بلطف دون حبيبات كاشطة قاسية',
        'غني بفيتامين E وبوليفينولات الزيتون للحفاظ على نعومة البشرة',
        'متوفر بروائح مخصصة: الأوكالبتوس، الورد، زهر البرتقال، الأركان',
        'مثالي لمراكز السبا والحمام المغربي وعلامات العناية بالجسم',
      ],
      es: [
        'Suaviza las células muertas sin microesferas abrasivas',
        'Rico en vitamina E y polifenoles de oliva para una piel flexible',
        'Aromas a medida: Eucalipto, Rosa Damascena, Azahar, Argán',
        'Listo para spas, hammams y líneas corporales',
      ],
    },
    specs: {
      en: [
        { label: 'INCI Name', value: 'Aqua, Olea Europaea Fruit Oil, Potassium Hydroxide' },
        { label: 'Origin', value: 'Marrakech, Morocco' },
        { label: 'Texture', value: 'Smooth dark amber paste' },
        { label: 'Shelf Life', value: '24 months' },
        { label: 'Lead Time', value: '10–14 business days' },
      ],
      fr: [
        { label: 'Nom INCI', value: 'Aqua, Olea Europaea Fruit Oil, Potassium Hydroxide' },
        { label: 'Origine', value: 'Marrakech, Maroc' },
        { label: 'Texture', value: 'Pâte onctueuse ambre foncé' },
        { label: 'Conservation', value: '24 mois' },
        { label: 'Délai', value: '10 à 14 jours ouvrés' },
      ],
      ar: [
        { label: 'الاسم العلمي (INCI)', value: 'Aqua, Olea Europaea Fruit Oil, Potassium Hydroxide' },
        { label: 'المنشأ', value: 'مراكش، المغرب' },
        { label: 'القوام', value: 'عجينة ناعمة داكنة' },
        { label: 'مدة الصلاحية', value: '24 شهراً' },
        { label: 'مدة التجهيز', value: '10–14 يوم عمل' },
      ],
      es: [
        { label: 'Nombre INCI', value: 'Aqua, Olea Europaea Fruit Oil, Potassium Hydroxide' },
        { label: 'Origen', value: 'Marrakech, Marruecos' },
        { label: 'Textura', value: 'Pasta suave ámbar oscuro' },
        { label: 'Vida útil', value: '24 meses' },
        { label: 'Plazo', value: '10–14 días hábiles' },
      ],
    },
  },
  {
    slug: 'atlas-ghassoul-clay',
    image: 'ghassoul-powder',
    category: {
      en: 'Clays & Masks',
      fr: 'Argiles & Masques',
      ar: 'الطين والأقنعة',
      es: 'Arcillas y Mascarillas',
    },
    name: {
      en: 'Atlas Mountains Ghassoul Clay',
      fr: 'Argile Ghassoul de l’Atlas',
      ar: 'طين الغاسول المغربي من جبال الأطلس',
      es: 'Arcilla Ghassoul del Atlas',
    },
    shortDesc: {
      en: 'Mineral-rich volcanic clay from the Middle Atlas, finely milled for purifying face masks, body wraps, and hair cleansers.',
      fr: 'Argile volcanique riche en minéraux du Moyen Atlas, finement moulue pour masques visage, corps et cheveux.',
      ar: 'طين بركاني غني بالمعادن من الأطلس المتوسط، مطحون بدقة لأقنعة الوجه والجسم وتنظيف الشعر.',
      es: 'Arcilla volcánica rica en minerales del Atlas Medio, molida finamente para mascarillas faciales, corporales y capilares.',
    },
    description: {
      en: 'Harvested exclusively from the Moulouya valley in Morocco’s Middle Atlas, our Ghassoul (Rhassoul) clay is sun-dried and micro-milled for effortless mixing. Naturally rich in silica, magnesium, and calcium, it absorbs excess sebum without stripping natural moisture.',
      fr: 'Récolté exclusivement dans la vallée de la Moulouya au Moyen Atlas, notre ghassoul est séché au soleil et micronisé. Naturellement riche en silice, magnésium et calcium, il absorbe l’excès de sébum sans dessécher.',
      ar: 'يُستخرج حصرياً من وادي ملوية في الأطلس المتوسط بالمغرب، ويُجفف تحت أشعة الشمس ويُطحن بدقة لسهولة الخلط. غني بالسيليكا والمغنيسيوم والكالسيوم، يمتص الدهون الزائدة دون تجفيف البشرة.',
      es: 'Extraída exclusivamente del valle del Muluya en el Atlas Medio, nuestra arcilla Ghassoul se seca al sol y se microniza. Rica en sílice, magnesio y calcio, absorbe el exceso de sebo sin resecar.',
    },
    moq: {
      en: 'MOQ: 100 units',
      fr: 'MOQ : 100 unités',
      ar: 'الحد الأدنى: 100 وحدة',
      es: 'MOQ: 100 unidades',
    },
    packaging: {
      en: '150 g, 250 g, 500 g kraft pouch, jar, or bulk 25 kg',
      fr: 'Sachet kraft, pot 150 g, 250 g, 500 g ou vrac 25 kg',
      ar: 'أكياس كرافت أو عبوات 150 غ، 250 غ، 500 غ أو بالجملة 25 كغ',
      es: 'Bolsa kraft o tarro de 150 g, 250 g, 500 g o a granel 25 kg',
    },
    benefits: {
      en: [
        'Detoxifies pores and balances oily or combination skin',
        'Adds natural volume and softness when used as a hair mask',
        '100% natural, preservative-free, and vegan-friendly',
        'Available as superfine powder or traditional sun-dried flakes',
      ],
      fr: [
        'Détoxifie les pores et équilibre les peaux mixtes à grasses',
        'Apporte volume et douceur en masque capillaire naturel',
        '100% naturel, sans conservateurs et vegan',
        'Disponible en poudre ultrafine ou en plaquettes traditionnelles',
      ],
      ar: [
        'ينقي المسام ويوازن البشرة الدهنية والمختلطة',
        'يمنح الشعر حجماً طبيعياً ونعومة عند استخدامه كقناع للشعر',
        'طبيعي 100%، خالٍ من المواد الحافظة ومناسب للنباتيين',
        'متوفر على شكل بودرة ناعمة جداً أو رقائق تقليدية',
      ],
      es: [
        'Desintoxica los poros y equilibra pieles mixtas o grasas',
        'Aporta volumen natural y suavidad como mascarilla capilar',
        '100% natural, sin conservantes y apto para veganos',
        'Disponible en polvo superfino o láminas tradicionales',
      ],
    },
    specs: {
      en: [
        { label: 'INCI Name', value: 'Moroccan Lava Clay' },
        { label: 'Origin', value: 'Middle Atlas, Morocco' },
        { label: 'Mesh Size', value: '200–300 mesh (micro-milled)' },
        { label: 'Certifications', value: 'COSMOS / Natural Origin' },
        { label: 'Lead Time', value: '7–12 business days' },
      ],
      fr: [
        { label: 'Nom INCI', value: 'Moroccan Lava Clay' },
        { label: 'Origine', value: 'Moyen Atlas, Maroc' },
        { label: 'Granulométrie', value: '200–300 mesh (micronisé)' },
        { label: 'Certifications', value: 'COSMOS / Origine Naturelle' },
        { label: 'Délai', value: '7 à 12 jours ouvrés' },
      ],
      ar: [
        { label: 'الاسم العلمي (INCI)', value: 'Moroccan Lava Clay' },
        { label: 'المنشأ', value: 'الأطلس المتوسط، المغرب' },
        { label: 'النعومة', value: '200–300 mesh (مطحون بدقة)' },
        { label: 'الشهادات', value: 'COSMOS / أصل طبيعي' },
        { label: 'مدة التجهيز', value: '7–12 يوم عمل' },
      ],
      es: [
        { label: 'Nombre INCI', value: 'Moroccan Lava Clay' },
        { label: 'Origen', value: 'Atlas Medio, Marruecos' },
        { label: 'Granulometría', value: '200–300 mesh (micronizado)' },
        { label: 'Certificaciones', value: 'COSMOS / Origen Natural' },
        { label: 'Plazo', value: '7–12 días hábiles' },
      ],
    },
  },
  {
    slug: 'damask-rose-water',
    image: 'rose-petals',
    category: {
      en: 'Floral Hydrosols',
      fr: 'Hydrolats Floraux',
      ar: 'المياه المقطرة',
      es: 'Hidrolatos Florales',
    },
    name: {
      en: 'Kelaat M’Gouna Damask Rose Water',
      fr: 'Eau de Rose de Damas (Kelaat M’Gouna)',
      ar: 'ماء الورد الدمشقي (قلعة مكونة)',
      es: 'Agua de Rosa Damascena (Kelaat M’Gouna)',
    },
    shortDesc: {
      en: 'Steam-distilled organic Rosa damascena hydrosol from Morocco’s Valley of Roses for soothing facial mists and toners.',
      fr: 'Hydrolat bio distillé à la vapeur de Rosa damascena de la Vallée des Roses pour brumes et toniques.',
      ar: 'ماء ورد عضوي مقطر بالبخار من قلعة مكونة، مثالي كتونر مهدئ وبخاخ منعش للوجه.',
      es: 'Hidrolato orgánico destilado al vapor de Rosa damascena del Valle de las Rosas para tónicos y brumas.',
    },
    description: {
      en: 'Distilled in copper stills from hand-picked Rosa damascena petals in Kelaat M’Gouna, our pure rose hydrosol calms redness, hydrates, and balances skin pH. Free from synthetic fragrance or alcohol.',
      fr: 'Distillé en alambic à partir de pétales cueillis à la main à Kelaat M’Gouna, notre hydrolat pur apaise les rougeurs, hydrate et équilibre le pH cutané sans alcool ni parfum synthétique.',
      ar: 'مقطر بالبخار من بتلات الورد الدمشقي المقطوفة يدوياً في قلعة مكونة، يهدئ الاحمرار ويرطب البشرة ويوازن درجة حموضتها، خالٍ تماماً من الكحول والعطور الصناعية.',
      es: 'Destilado al vapor de pétalos recogidos a mano en Kelaat M’Gouna, calma el enrojecimiento, hidrata y equilibra el pH de la piel sin alcohol ni fragancias sintéticas.',
    },
    moq: {
      en: 'MOQ: 100 units',
      fr: 'MOQ : 100 unités',
      ar: 'الحد الأدنى: 100 وحدة',
      es: 'MOQ: 100 unidades',
    },
    packaging: {
      en: '100 ml, 200 ml glass mist spray bottle',
      fr: 'Flacon spray verre 100 ml, 200 ml',
      ar: 'بخاخ زجاجي 100 مل أو 200 مل',
      es: 'Frasco pulverizador de vidrio de 100 ml, 200 ml',
    },
    benefits: {
      en: [
        'Instantly refreshes, tones, and calms sensitive or irritated skin',
        '100% steam-distilled hydrosol — never diluted with tap water or synthetic scent',
        'Ideal base for facial mists, clay mask activators, and soothing toners',
        'Delicate natural floral aroma',
      ],
      fr: [
        'Rafraîchit, tonifie et apaise instantanément les peaux sensibles',
        'Hydrolat 100% distillé à la vapeur, sans dilution ni parfum synthétique',
        'Base idéale pour brumes visage, toniques et activateurs de masques',
        'Parfum floral naturel délicat',
      ],
      ar: [
        'ينعش البشرة الحساسة ويهدئها ويرطبها فوراً',
        'مقطر بالبخار 100% بدون تخفيف أو عطور صناعية',
        'مثالي كبخاخ للوجه أو تونر أو لخلط أقنعة الطين',
        'رائحة زهرية طبيعية لطيفة',
      ],
      es: [
        'Refresca, tonifica y calma al instante las pieles sensibles',
        'Hidrolato 100% destilado al vapor, sin diluciones ni perfumes sintéticos',
        'Base ideal para brumas faciales, tónicos y activadores de mascarillas',
        'Aroma floral natural y delicado',
      ],
    },
    specs: {
      en: [
        { label: 'INCI Name', value: 'Rosa Damascena Flower Water' },
        { label: 'Origin', value: 'Kelaat M’Gouna, Morocco' },
        { label: 'Method', value: 'Steam Distillation' },
        { label: 'pH', value: '4.5 – 5.5' },
        { label: 'Lead Time', value: '10–14 business days' },
      ],
      fr: [
        { label: 'Nom INCI', value: 'Rosa Damascena Flower Water' },
        { label: 'Origine', value: 'Kelaat M’Gouna, Maroc' },
        { label: 'Méthode', value: 'Distillation à la vapeur' },
        { label: 'pH', value: '4.5 – 5.5' },
        { label: 'Délai', value: '10 à 14 jours ouvrés' },
      ],
      ar: [
        { label: 'الاسم العلمي (INCI)', value: 'Rosa Damascena Flower Water' },
        { label: 'المنشأ', value: 'قلعة مكونة، المغرب' },
        { label: 'الطريقة', value: 'تقطير بالبخار' },
        { label: 'درجة الحموضة (pH)', value: '4.5 – 5.5' },
        { label: 'مدة التجهيز', value: '10–14 يوم عمل' },
      ],
      es: [
        { label: 'Nombre INCI', value: 'Rosa Damascena Flower Water' },
        { label: 'Origen', value: 'Kelaat M’Gouna, Marruecos' },
        { label: 'Método', value: 'Destilación al vapor' },
        { label: 'pH', value: '4.5 – 5.5' },
        { label: 'Plazo', value: '10–14 días hábiles' },
      ],
    },
  },
  {
    slug: 'sidr-herbal-powder',
    image: 'herbal-powders',
    category: {
      en: 'Hair & Botanical Powders',
      fr: 'Poudres Capillaires & Botaniques',
      ar: 'الأعشاب والبودرة النباتية',
      es: 'Polvos Capilares y Botánicos',
    },
    name: {
      en: 'Moroccan Sidr & Botanical Hair Powder',
      fr: 'Poudre de Sidr & Plantes Capillaires',
      ar: 'بودرة السدر المغربي والأعشاب للشعر',
      es: 'Polvo de Sidr y Plantas Capilares',
    },
    shortDesc: {
      en: 'Finely sifted Ziziphus spina-christi leaf powder for gentle, sulfate-free hair cleansing, volume, and scalp care.',
      fr: 'Poudre de feuilles de Sidr finement tamisée pour un lavage doux sans sulfate, volume et soin du cuir chevelu.',
      ar: 'مسحوق أوراق السدر المغربي المنخول بدقة لتنظيف الشعر بلطف بدون سلفات، وتعزيز الكثافة وصحة الفروة.',
      es: 'Polvo de hojas de Sidr finamente tamizado para lavado suave sin sulfatos, volumen y cuidado del cuero cabelludo.',
    },
    description: {
      en: 'Rich in natural saponins and mucilage, our Moroccan Sidr powder cleanses hair and scalp gently without stripping natural oils or fading color. Can be supplied pure or custom-blended with henna, amla, or rosemary.',
      fr: 'Riche en saponines naturelles et mucilages, notre poudre de Sidr marocaine nettoie en douceur sans agresser le cuir chevelu ni ternir la couleur. Disponible pure ou en mélange sur mesure.',
      ar: 'غنية بالصابونين الطبيعي، تنظف بودرة السدر المغربي الشعر وفروة الرأس بلطف دون تجريدهما من الزيوت الطبيعية. متوفرة نقية أو ممزوجة حسب الطلب مع الحناء أو إكليل الجبل.',
      es: 'Rica en saponinas naturales y mucílagos, limpia suavemente el cabello y el cuero cabelludo sin resecar ni alterar el color. Disponible pura o en mezclas personalizadas.',
    },
    moq: {
      en: 'MOQ: 100 units',
      fr: 'MOQ : 100 unités',
      ar: 'الحد الأدنى: 100 وحدة',
      es: 'MOQ: 100 unidades',
    },
    packaging: {
      en: '150 g, 250 g resealable pouch or jar',
      fr: 'Sachet zip ou pot 150 g, 250 g',
      ar: 'كيس قابل للإغلاق أو علبة 150 غ، 250 غ',
      es: 'Bolsa con cierre o tarro de 150 g, 250 g',
    },
    benefits: {
      en: [
        'Cleanses scalp gently thanks to natural plant saponins',
        'Boosts hair volume, thickness, and natural shine',
        'Soothes itchy or sensitive scalps',
        '100% pure botanical powder with zero additives',
      ],
      fr: [
        'Nettoie le cuir chevelu en douceur grâce aux saponines végétales',
        'Apporte volume, densité et brillance naturelle',
        'Apaise les cuirs chevelus sensibles ou irrités',
        'Poudre botanique 100% pure sans aucun additif',
      ],
      ar: [
        'ينظف فروة الرأس بلطف بفضل الصابونين النباتي الطبيعي',
        'يعزز كثافة الشعر وحجمه ولمعانه الطبيعي',
        'يهدئ فروة الرأس الحساسة',
        'بودرة نباتية نقية 100% بدون أي إضافات',
      ],
      es: [
        'Limpia el cuero cabelludo suavemente gracias a las saponinas naturales',
        'Aporta volumen, densidad y brillo natural al cabello',
        'Calma los cueros cabelludos sensibles o irritados',
        'Polvo botánico 100% puro sin aditivos',
      ],
    },
    specs: {
      en: [
        { label: 'INCI Name', value: 'Ziziphus Spina-Christi Leaf Powder' },
        { label: 'Origin', value: 'Southern Morocco' },
        { label: 'Mesh Size', value: '200 mesh (triple-sifted)' },
        { label: 'Certifications', value: '100% Natural / Vegan' },
        { label: 'Lead Time', value: '7–12 business days' },
      ],
      fr: [
        { label: 'Nom INCI', value: 'Ziziphus Spina-Christi Leaf Powder' },
        { label: 'Origine', value: 'Sud du Maroc' },
        { label: 'Granulométrie', value: '200 mesh (triple tamisage)' },
        { label: 'Certifications', value: '100% Naturel / Vegan' },
        { label: 'Délai', value: '7 à 12 jours ouvrés' },
      ],
      ar: [
        { label: 'الاسم العلمي (INCI)', value: 'Ziziphus Spina-Christi Leaf Powder' },
        { label: 'المنشأ', value: 'جنوب المغرب' },
        { label: 'النعومة', value: '200 mesh (منخول ثلاث مرات)' },
        { label: 'الشهادات', value: 'طبيعي 100% / نباتي' },
        { label: 'مدة التجهيز', value: '7–12 يوم عمل' },
      ],
      es: [
        { label: 'Nombre INCI', value: 'Ziziphus Spina-Christi Leaf Powder' },
        { label: 'Origen', value: 'Sur de Marruecos' },
        { label: 'Granulometría', value: '200 mesh (triple tamizado)' },
        { label: 'Certificaciones', value: '100% Natural / Vegano' },
        { label: 'Plazo', value: '7–12 días hábiles' },
      ],
    },
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
