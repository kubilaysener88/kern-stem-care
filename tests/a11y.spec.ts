import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import type { Result } from 'axe-core';

/**
 * WCAG 2.1 AA accessibility checks for every route, powered by axe-core.
 * Run with `npm run test:a11y` (builds + serves + scans).
 */

const ROUTES = [
  '/en',
  '/es',
  '/en/services',
  '/es/services',
  '/en/services/stem-cells',
  '/en/services/exosomes',
  '/en/services/fibroblasts',
  '/en/services/placenta',
  '/es/services/stem-cells',
  '/es/services/placenta',
  '/en/about',
  '/es/about',
  '/en/process',
  '/es/process',
  '/en/testimonials',
  '/es/testimonials',
  '/en/pricing',
  '/es/precios',
  '/en/how-to-choose-a-clinic',
  '/es/como-elegir-clinica',
  '/en/contact',
  '/es/contact',
  '/en/estimate',
  '/es/cotizacion',
  '/en/privacy',
  '/es/privacy',
  '/en/terms',
  '/es/terms',
  '/en/medical-disclaimer',
  '/es/medical-disclaimer',
  '/en/blog',
  '/es/blog',
  '/en/blog/is-stem-cell-therapy-legal-in-mexico',
  '/es/blog/es-legal-la-terapia-con-celulas-madre-en-mexico',
  '/en/blog/how-much-does-stem-cell-therapy-cost-in-mexico',
  '/en/blog/stem-cells-vs-exosomes-difference',
  '/en/blog/what-to-expect-medical-travel-cancun',
  '/es/blog/cuanto-cuesta-la-terapia-con-celulas-madre-en-mexico',
  '/es/blog/celulas-madre-vs-exosomas-diferencia',
  '/es/blog/que-esperar-viaje-turismo-medico-cancun',
  '/en/blog/is-stem-cell-therapy-safe',
  '/es/blog/es-segura-la-terapia-con-celulas-madre',
  '/en/blog/stem-cell-therapy-results-timeline',
  '/es/blog/cuanto-tarda-en-verse-resultados-celulas-madre',
  '/en/blog/pain-worse-before-better-stem-cell-therapy',
  '/es/blog/es-normal-que-duela-mas-antes-de-mejorar',
  '/en/blog/stem-cell-therapy-arthritis-joint-pain',
  '/es/blog/terapia-con-celulas-madre-para-artritis-dolor-articular',
  '/en/blog/stem-cell-therapy-cost-cancun-tijuana-usa',
  '/es/blog/costo-terapia-celulas-madre-cancun-tijuana-eeuu',
  '/en/blog/exosome-therapy-for-skin',
  '/es/blog/terapia-con-exosomas-para-la-piel',
  '/en/blog/fibroblast-therapy-for-skin',
  '/es/blog/terapia-con-fibroblastos-para-la-piel',
  '/en/blog/freeze-dried-placenta-therapy',
  '/es/blog/implante-de-placenta-liofilizada',
  '/en/blog/stem-cell-therapy-for-bone-regeneration',
  '/es/blog/celulas-madre-para-regeneracion-osea',
  '/en/blog/stem-cell-iv-vs-joint-injection',
  '/es/blog/celulas-madre-intravenosas-o-inyeccion-articular',
  '/en/blog/what-is-a-cell-therapy-center',
  '/es/blog/centros-de-terapia-celular',
  '/en/blog/how-long-does-stem-cell-therapy-last',
  '/es/blog/cuanto-duran-los-efectos-de-las-celulas-madre',
  '/en/blog/can-stem-cells-repair-knee-cartilage',
  '/es/blog/celulas-madre-regenerar-cartilago-rodilla',
  '/en/blog/does-insurance-cover-stem-cell-therapy',
  '/es/blog/el-seguro-cubre-la-terapia-con-celulas-madre',
  '/en/blog/is-stem-cell-therapy-in-mexico-safe',
  '/es/blog/es-seguro-ponerse-celulas-madre-en-mexico',
  '/en/blog/mexico-cell-therapy-market',
  '/es/blog/mercado-de-terapia-celular-en-mexico',
  '/en/blog/stem-cell-pills-capsules-and-creams',
  '/es/blog/celulas-madre-en-pastillas-capsulas-y-cremas',
  '/en/blog/stem-cell-therapy-for-back-pain-herniated-disc',
  '/es/blog/celulas-madre-para-hernia-de-disco-y-columna',
  '/en/blog/stem-cell-therapy-packages-mexico',
  '/es/blog/paquetes-de-celulas-madre-en-mexico',
  '/en/blog/who-is-a-candidate-for-stem-cell-therapy',
  '/es/blog/quien-es-candidato-para-celulas-madre',
  '/en/blog/stem-cell-therapy-for-shoulder-rotator-cuff',
  '/es/blog/celulas-madre-para-hombro-manguito-rotador',
  '/en/blog/what-are-stem-cells-used-for',
  '/es/blog/para-que-sirven-las-celulas-madre',
  '/en/blog/stem-cell-therapy-for-hip',
  '/es/blog/celulas-madre-para-la-cadera',
  '/en/blog/stem-cell-therapy-for-knees-cost',
  '/es/blog/celulas-madre-rodilla-precio',
  '/en/blog/how-are-stem-cells-injected-aftercare',
  '/es/blog/como-se-aplican-las-celulas-madre',
  '/en/blog/mesenchymal-stem-cells',
  '/es/blog/celulas-madre-mesenquimales',
  '/en/blog/why-isnt-stem-cell-therapy-fda-approved',
  '/es/blog/por-que-las-celulas-madre-no-estan-aprobadas-por-la-fda',
  '/en/blog/what-are-exosomes-uses-cost',
  '/es/blog/exosomas-que-son-para-que-sirven-precio',
  '/en/blog/knee-injections-cortisone-gel-prp-stem-cells',
  '/es/blog/infiltracion-de-rodilla-cortisona-acido-hialuronico-prp-celulas-madre',
  '/en/blog/alternatives-to-knee-replacement-surgery',
  '/es/blog/alternativas-a-la-protesis-de-rodilla',
  // Partner and team detail pages. These were never covered: the partner pages
  // are photo galleries and credential badges, which is exactly where contrast
  // and alt-text problems hide, and Y&H Clinic went public with six photos.
  // Only the entries with real data are listed — the placeholder ones are
  // noindexed and unlinked, so they are not part of the public site.
  '/en/partners/timeless-beauty',
  '/es/partners/timeless-beauty',
  '/en/partners/yh-clinic',
  '/es/partners/yh-clinic',
  '/en/partners/nao-biotechnology',
  '/es/partners/nao-biotechnology',
  '/en/team/logistics-travel',
  '/es/team/logistics-travel',
];

const WCAG_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

function format(violations: Result[]): string {
  if (!violations.length) return '';
  return violations
    .map((v) => {
      const targets = v.nodes.map((n) => `      - ${n.target.join(' ')}`).join('\n');
      return `  [${v.impact ?? 'n/a'}] ${v.id}: ${v.help}\n    ${v.helpUrl}\n${targets}`;
    })
    .join('\n');
}

for (const route of ROUTES) {
  test(`a11y (WCAG 2.1 AA): ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'load' });
    // The home page defers its non-critical JS (carousel, testimonial filters),
    // so at the `load` event the DOM is still being written to. Injecting axe
    // into a page mid-mutation failed intermittently — three times in eight full
    // runs, always on /en, always inside AxeBuilder.analyze rather than as a
    // rule violation. Wait for the page to go quiet first.
    await page.waitForLoadState('networkidle');
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG_AA_TAGS).analyze();
    if (violations.length) {
      console.log(`\n✗ ${route}\n${format(violations)}\n`);
    }
    expect(violations, `${violations.length} accessibility violation(s) on ${route}`).toEqual([]);
  });
}
