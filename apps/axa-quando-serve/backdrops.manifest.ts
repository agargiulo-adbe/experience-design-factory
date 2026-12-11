import type { AssetSlot } from '@edf/core/assets/types';

/**
 * «Quando serve» (Adobe × AXA Italia) — le scene della storia, generate con
 * Firefly (C2PA in provenance.json). Si rigenerano con:
 *
 *   pnpm --filter axa-quando-serve assets:build
 *
 * UN MONDO, NESSUN VOLTO (regola nata su Max Mara e Intesa: lo stock non sa
 * dare la stessa persona in sette scene, un generatore sì se il prompt fissa il
 * mondo, e le facce si tolgono). Qui il mondo è:
 *   · la casa di Elena a Milano: noce, lino crema, tessuti blu notte;
 *   · il segno di Marta: il grembiule bianco da piccola chef, il cucchiaio di
 *     legno, il quaderno di disegni;
 *   · la luce segue gli atti: sera (la promessa), alba fredda e pioggia (la
 *     prova), pomeriggio dorato un mese dopo (la promessa mantenuta).
 * Nessun logo, nessun testo, nessun richiamo allo spot della campagna: la
 * campagna si cita a voce, la sua creatività non si imita (è loro e della loro
 * agenzia). Il blu AXA entra solo come colore di oggetti, mai come marchio.
 *
 * Le scene stanno sotto uno scrim in tinta: si guardano a dimensione intera
 * prima di posarle, e si misura il contrasto nel caso peggiore (audit:ink).
 */
const STILE = ', candid 35mm film photograph, natural light, fine grain, shallow depth of field, palette of walnut wood, cream linen and deep navy blue with a single small warm accent, quiet, realistic, editorial, generous empty space on the left third of the frame';
const NO = 'faces, face, head, portrait, eyes, people, person, child face, text, letters, words, numbers, readable screen, logos, brand names, license plate, signage, watermark, neon, oversaturated, harsh flash, cartoon, illustration, cgi, deformed hands, extra fingers';
const scena = (id: string, prompt: string, seed: number): AssetSlot => ({
  id, type: 'firefly', contentClass: 'photo', prompt: prompt + STILE, negativePrompt: NO,
  aspect: '16:9', width: 2400, grade: 'none', seed, alt: '',
});

export const assets: AssetSlot[] = [
  // Copertina: la sera dello spot, la torta di Marta nel forno (il grembiule da solo
  // sembrava un fantasma sul telefono, owner 11 dic 2026).
  scena('cover-sera', 'Night in a family kitchen, a built-in home oven glowing warm amber through its glass door with a round homemade cake baking on the rack, set between flat handleless deep navy blue cabinet doors, in the foreground a walnut counter with a cream ceramic mixing bowl, a dusting of flour and a wooden spoon, dark and calm, minimal', 3822),
  // Apertura, «si giudica quando serve»: il pulsante delle quattro frecce.
  scena('quando-serve', 'Inside a dark car at blue dawn, close view of the red hazard warning button glowing on the dashboard, raindrops on the windshield, blurred amber lights of the road outside, deep navy shadows, calm and tense', 4433),
  // Atto I, la promessa: la sera dello spot, il disegno della bambina.
  scena('atto-promessa', 'Evening living room in a Milan apartment, a soft blue glow from an unseen television washing over the wall, on a walnut coffee table a child’s crayon drawing of a chef hat and a cake on white paper with crayons scattered, a navy blue throw on a cream linen sofa', 2711),
  // Atto II, la prova: il lunedì in tangenziale.
  scena('atto-prova', 'Early Monday morning in light rain, a dark blue hatchback stopped on the hard shoulder of a wide multi-lane ring road, seen from behind at a distance, hazard lights glowing amber, wet asphalt reflections, cold blue dawn light, blurred passing traffic lights', 4433),
  // Atto III, la promessa mantenuta: un mese dopo, la torta.
  scena('atto-mantenuta', 'Late afternoon in the same family kitchen a month later, warm golden sunlight across the walnut table, a homemade cake on a plate, a dusting of flour, a small child-size white chef apron hanging on a hook, a wooden spoon in a jar', 2711),
  // Il giro si chiude: un anello di luce.
  scena('giro', 'Aerial night view of a large circular road junction with long-exposure light trails forming a complete glowing ring, deep navy blue night, a single warm red tail light streak, abstract and calm', 5511),
  // Elena e Marta (slide chiara): il mattino, il quaderno.
  scena('elena-mattino', 'Bright morning on a walnut kitchen table by a tall window in Milan, a child’s notebook open with crayon drawings of cakes and a chef hat, a cream ceramic mug, a navy linen napkin, a smartphone face down, soft diffuse daylight', 2711),
];
