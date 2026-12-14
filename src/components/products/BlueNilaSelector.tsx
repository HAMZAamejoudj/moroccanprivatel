'use client';

import { useState } from 'react';
import { Photo } from '@/components/ui/Photo';
import type { Locale } from '@/i18n/routing';

const COPY: Record<Locale, {
  powder: string;
  stone: string;
  comparisonTitle: string;
  headers: [string, string, string];
  rows: [string, string, string][];
}> = {
  en: {
    powder: 'Blue Nila Powder',
    stone: 'Blue Nila Stone',
    comparisonTitle: 'Blue Nila Format Comparison: Powder vs. Stone',
    headers: ['Attribute', 'Blue Nila Powder', 'Blue Nila Stone'],
    rows: [
      ['Physical format', 'Fine milled powder', 'Raw solid chunks'],
      ['Appearance', 'Uniform deep blue powder', 'Irregular blue mineral/pigment stones'],
      ['Handling', 'Ready for direct jar/pouch filling', 'Requires crushing or whole-chunk packing'],
      ['Composition', 'Verified per batch (COA / SDS)', 'Verified per batch (COA / SDS)'],
      ['Packaging', 'Opaque moisture-barrier jars or pouches', 'Kraft/rigid boxes or sealed pouches'],
      ['Intended use', 'Hammam masks & body-care blends', 'Artisan retail & heritage collections'],
      ['Documentation', 'Batch COA, SDS & identity check', 'Batch COA, SDS & identity check'],
    ],
  },
  fr: {
    powder: 'Poudre de Nila bleue',
    stone: 'Pierre de Nila bleue',
    comparisonTitle: 'Comparaison des formats : Poudre vs Pierre',
    headers: ['Critère', 'Poudre de Nila bleue', 'Pierre de Nila bleue'],
    rows: [
      ['Format physique', 'Poudre finement moulue', 'Blocs solides bruts'],
      ['Aspect', 'Poudre bleu intense uniforme', 'Pierres bleues irrégulières'],
      ['Manipulation', 'Prête pour remplissage en pots/sachets', 'Broyage ou conditionnement en morceaux'],
      ['Composition', 'Vérifiée par lot (COA / FDS)', 'Vérifiée par lot (COA / FDS)'],
      ['Emballage', 'Pots opaques ou sachets barrière', 'Boîtes rigides ou sachets scellés'],
      ['Usage prévu', 'Masques hammam et soins corporels', 'Vente artisanale et gammes patrimoniales'],
      ['Documentation', 'COA, FDS et contrôle d’identité', 'COA, FDS et contrôle d’identité'],
    ],
  },
  ar: {
    powder: 'مسحوق النيلة الزرقاء',
    stone: 'حجر النيلة الزرقاء',
    comparisonTitle: 'مقارنة صيغ النيلة الزرقاء: المسحوق مقابل الحجر',
    headers: ['المعيار', 'مسحوق النيلة الزرقاء', 'حجر النيلة الزرقاء'],
    rows: [
      ['الشكل الفيزيائي', 'مسحوق ناعم مطحون', 'قطع صلبة خام'],
      ['المظهر', 'مسحوق أزرق داكن متجانس', 'أحجار زرقاء غير منتظمة'],
      ['المناولة', 'جاهز للتعبئة المباشرة في البرطمانات', 'يتطلب الطحن أو التعبئة كقطع كاملة'],
      ['التركيبة', 'مؤكدة لكل دفعة (COA / SDS)', 'مؤكدة لكل دفعة (COA / SDS)'],
      ['التغليف', 'برطمانات معتمة أو أكياس عازلة للرطوبة', 'علب مقواة أو أكياس محكمة الإغلاق'],
      ['الاستخدام المقصود', 'أقنعة الحمام وخلطات العناية بالجسم', 'التجزئة الحرفية والمجموعات التراثية'],
      ['الوثائق', 'COA وSDS والتحقق من الهوية', 'COA وSDS والتحقق من الهوية'],
    ],
  },
  es: {
    powder: 'Polvo de Nila azul',
    stone: 'Piedra de Nila azul',
    comparisonTitle: 'Comparación de formatos: Polvo frente a Piedra',
    headers: ['Atributo', 'Polvo de Nila azul', 'Piedra de Nila azul'],
    rows: [
      ['Formato físico', 'Polvo molido fino', 'Trozos sólidos brutos'],
      ['Aspecto', 'Polvo azul intenso uniforme', 'Piedras azules irregulares'],
      ['Manipulación', 'Listo para envasado directo', 'Requiere molienda o envasado en trozos'],
      ['Composición', 'Verificada por lote (COA / FDS)', 'Verificada por lote (COA / FDS)'],
      ['Envase', 'Tarros opacos o bolsas barrera', 'Cajas rígidas o bolsas selladas'],
      ['Uso previsto', 'Mascarillas de hammam y cuidado corporal', 'Venta artesanal y colecciones tradicionales'],
      ['Documentación', 'COA, FDS y verificación de identidad', 'COA, FDS y verificación de identidad'],
    ],
  },
};

export function BlueNilaSelector({ locale }: { locale: Locale }) {
  const [format, setFormat] = useState<'powder' | 'stone'>('powder');
  const c = COPY[locale];
  const assetKey = format === 'powder' ? 'blue-nila' : 'blue-nila-stone';

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFormat('powder')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            format === 'powder' ? 'bg-brand text-white' : 'border border-line bg-canvas text-ink hover:border-brand'
          }`}
        >
          {c.powder}
        </button>
        <button
          type="button"
          onClick={() => setFormat('stone')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            format === 'stone' ? 'bg-brand text-white' : 'border border-line bg-canvas text-ink hover:border-brand'
          }`}
        >
          {c.stone}
        </button>
      </div>

      <div className="img-frame aspect-square max-w-md overflow-hidden rounded-2xl">
        <Photo k={assetKey} alt={format === 'powder' ? c.powder : c.stone} sizes="(min-width:1024px) 38vw, 100vw" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-start text-sm">
          <caption className="px-4 py-3 text-start font-semibold text-ink">{c.comparisonTitle}</caption>
          <thead className="border-y border-line bg-surface/60 text-xs uppercase tracking-wider text-muted">
            <tr>
              {c.headers.map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {c.rows.map(([attr, powderVal, stoneVal]) => (
              <tr key={attr}>
                <td className="px-4 py-3 font-medium text-ink">{attr}</td>
                <td className="px-4 py-3 text-muted">{powderVal}</td>
                <td className="px-4 py-3 text-muted">{stoneVal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
