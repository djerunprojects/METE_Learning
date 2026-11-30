import type { CaseStudy } from '../types'
import { no, ok } from './cases-a'

// Library · Case studies, part C. Composite scenarios written for teaching, based on typical problems described in
// ASM Handbook Vol. 11 (Failure Analysis and Prevention), Vol. 13 (Corrosion), Vol. 17 (Nondestructive Evaluation) and
// Vol. 18 (Friction, Lubrication, and Wear); Wulpi (Understanding How Components Fail); Fontana (Corrosion Engineering);
// Ezrin (Plastics Failure Guide); Ashby (Materials Selection in Mechanical Design); Ratner (Biomaterials Science);
// Trent & Wright (Metal Cutting).

export const casesC: CaseStudy[] = [
  {
    id: 'gear-pitting',
    title: 'The pitted gearbox',
    summary: 'A wind-farm gearbox grows noisy after two years. Find out why the gear teeth are falling apart.',
    kind: 'failure',
    intro: [
      'Vibration monitoring on a wind turbine shows a rising noise from the gearbox. When it is opened, several teeth on a **carburized steel gear** are covered with small craters.',
      'The gears were designed to last twenty years.',
    ],
    steps: [
      {
        evidence: [
          'The craters are shallow, with sharp edges, and sit along a band near the **pitch line** of each tooth, where rolling and sliding combine.',
          'There are no deep scratches or grooves, and no signs of overheating.',
        ],
        question: 'What kind of damage is this?',
        options: [
          ok('Surface (contact) fatigue pitting', 'Repeated high contact stress grows small cracks that release pits; the pitch line region is where it usually starts.'),
          no('Abrasive wear from dirt', 'Abrasion leaves scratches and grooves, not craters.'),
          no('Scuffing from lubricant breakdown', 'Scuffing is adhesive damage with torn, discolored surfaces, usually near the tooth tip or root.'),
        ],
      },
      {
        evidence: [
          'A tooth is sectioned and etched. The hard carburized **case is only about half** of the depth on the drawing.',
          'Hardness traverses confirm the surface is hard, but hardness drops off quickly below it.',
        ],
        question: 'Why does a thin case matter?',
        options: [
          ok('The highest shear stress from rolling contact sits below the surface, and here it falls in softer material', 'Contact stresses peak a little below the surface. If the case is too thin, cracks start in the weaker transition zone.'),
          no('It makes no difference, because only the surface touches', 'Contact fatigue is driven by stresses below the surface, so case depth matters a lot.'),
          no('A thin case makes the gear too brittle', 'A thin case is not more brittle; the problem is that it is not deep enough to carry the subsurface stress.'),
        ],
      },
      {
        evidence: [
          'The gear maker\'s furnace records show the carburizing time was **cut short** to meet a delivery date.',
          'Oil analysis shows normal levels of wear metals until recently, and the oil is clean.',
        ],
        question: 'What is the most likely root cause?',
        options: [
          ok('Too short a carburizing cycle gave a shallow case that could not carry the contact stresses', 'Case depth grows roughly with the square root of carburizing time, so cutting the time made the case too thin.'),
          no('Dirty oil', 'Oil analysis showed clean oil, and there are no abrasive scratches.'),
          no('The wrong gear tooth shape', 'Nothing points to a geometry problem; the gears match the drawing except for case depth.'),
        ],
      },
      {
        evidence: ['The operator asks whether the turbine can keep running until the next planned maintenance.'],
        question: 'What is the most sensible approach?',
        options: [
          ok('Monitor vibration and oil debris closely and plan a replacement soon', 'Pitting can progress to tooth breakage; close monitoring buys time safely while a replacement is planned.'),
          no('Ignore it: pitting never gets worse', 'Pits grow and spread, and can lead to spalling and tooth fracture.'),
          no('Switch to a thinner oil', 'Thinner oil gives a thinner film and more contact, making pitting worse.'),
        ],
      },
      {
        evidence: ['The gear maker wants to prevent this in future batches.'],
        question: 'Which corrective action targets the root cause?',
        options: [
          ok('Check case depth on test coupons from every furnace load before release', 'Coupons processed with the gears give a direct check on case depth and hardness.'),
          no('Make the gears from a softer steel', 'Softer gears would pit faster.'),
          no('Paint the gear teeth', 'Paint wears off immediately and does nothing for contact fatigue.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: contact fatigue from a shallow carburized case',
      body: [
        'The gear teeth failed by **rolling contact fatigue**. A shortened carburizing cycle gave a case that was too thin, so the peak subsurface shear stresses fell in softer material, where cracks started and grew into pits.',
      ],
      lessons: [
        'Pits near the pitch line with no scratches point to contact fatigue.',
        'Rolling contact stresses peak below the surface; case depth must cover that zone.',
        'Diffusion depth grows with the square root of time; shortcuts show up as thin cases.',
        'Process control with test coupons catches heat-treatment errors before parts ship.',
      ],
    },
    chapters: ['wear-tribology', 'heat-treatment-steels', 'diffusion', 'root-cause-analysis'],
    sources: ['ASM Handbook, Vol. 18: Friction, Lubrication, and Wear Technology (gear failures)', 'ASM Handbook, Vol. 11: Failure Analysis and Prevention (gears)'],
  },
  {
    id: 'sensitized-weld',
    title: 'The stainless pipe that rotted along its welds',
    summary: 'A stainless steel acid line leaks in narrow bands beside its welds. Track down why.',
    kind: 'failure',
    intro: [
      'A chemical plant pipes warm, dilute acid through **type 304 stainless steel**. After a year, leaks appear, always in narrow bands a few millimeters **beside the welds**, never in the weld metal itself or far from it.',
    ],
    steps: [
      {
        evidence: [
          'A section through a leak shows corrosion that follows the **grain boundaries**. Grains have fallen out, leaving a sugary, crumbly surface.',
        ],
        diagram: 'weld_section',
        question: 'What form of corrosion is this?',
        options: [
          ok('Intergranular corrosion', 'Attack along grain boundaries, with grains dropping out, is the signature of intergranular corrosion.'),
          no('Uniform corrosion', 'Uniform corrosion thins the whole surface evenly; this attack is concentrated at grain boundaries in narrow bands.'),
          no('Galvanic corrosion', 'There is no second metal, and the attack follows grain boundaries.'),
        ],
      },
      {
        evidence: ['The bands lie in the part of the heat-affected zone that was heated to roughly **500–800 °C** during welding.'],
        question: 'What happened to the steel in that temperature range?',
        options: [
          ok('Chromium carbides formed at grain boundaries, leaving chromium-depleted zones next to them', 'This is sensitization: chromium is tied up in carbides, so the boundary regions are no longer stainless.'),
          no('The steel melted', 'Those temperatures are far below the melting point.'),
          no('The steel turned to martensite', 'Type 304 is austenitic and does not form martensite from a weld cycle.'),
        ],
      },
      {
        evidence: ['The mill certificate shows a carbon content of **0.07%**, at the top of the allowed range for 304.'],
        question: 'Why does the carbon content matter?',
        options: [
          ok('More carbon means more chromium carbides and faster sensitization', 'Sensitization needs carbon; low-carbon grades leave too little to form many carbides.'),
          no('Carbon makes stainless steel magnetic', 'Carbon content is not the issue here; carbide formation is.'),
          no('It does not matter in stainless steels', 'Carbon content controls sensitization, which is why low-carbon grades exist.'),
        ],
      },
      {
        evidence: ['The plant must replace the line and wants a lasting fix.'],
        question: 'Which material choice fixes the root cause?',
        options: [
          ok('Use a low-carbon grade such as 304L, or a stabilized grade such as 321', 'Low carbon, or titanium and niobium that grab the carbon first, prevent chromium carbides from forming.'),
          no('Use the same 304 but paint the outside', 'The attack is from the acid inside; outside paint does nothing.'),
          no('Use plain carbon steel', 'Carbon steel would corrode rapidly in acid everywhere.'),
        ],
      },
      {
        evidence: ['A spare spool of the old 304 pipe has already been welded and cannot be scrapped.'],
        question: 'How could that spool be made safe?',
        options: [
          ok('A solution anneal (heating to about 1050 °C and quenching) dissolves the carbides', 'Solution annealing redissolves chromium carbides and restores corrosion resistance, if the part can be heated and quenched without distortion.'),
          no('A stress relief at 600 °C', 'That temperature is in the sensitizing range and would make things worse.'),
          no('Grinding the weld bead flush', 'The problem is in the heat-affected zone, not the bead shape.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: weld decay of sensitized 304 stainless steel',
      body: [
        'Welding heated bands of the pipe into the **sensitizing range**. Chromium carbides formed at grain boundaries, leaving **chromium-depleted** zones that the acid attacked: classic **weld decay**.',
      ],
      lessons: [
        'Grain-boundary attack in bands beside stainless welds points to sensitization.',
        'Chromium below about 12% near the boundaries means the steel is no longer stainless there.',
        'Use low-carbon (L) or stabilized grades for welded parts in corrosive service.',
        'Solution annealing can rescue sensitized parts; stress relief in the sensitizing range harms them.',
      ],
    },
    chapters: ['forms-of-corrosion', 'welding-joining', 'electrochemistry'],
    sources: ['Fontana, Corrosion Engineering (intergranular corrosion)', 'ASM Handbook, Vol. 13A: Corrosion'],
  },
  {
    id: 'dezincified-valve',
    title: 'The valve that turned pink',
    summary: 'Brass plumbing fittings in a new building start leaking. Find out why the metal changed color.',
    kind: 'failure',
    intro: [
      'A few years after a building opened, several **brass** fittings in the cold-water system start weeping. The water supply is soft, slightly acidic and has fairly high chloride.',
    ],
    steps: [
      {
        evidence: [
          'Cut open, the fittings show **pink or copper-colored** patches instead of the usual yellow brass. The patches are porous and crumble easily, but the fittings still hold their shape.',
        ],
        question: 'What form of corrosion is this?',
        options: [
          ok('Dezincification, a type of selective leaching', 'Zinc is removed from the brass, leaving a weak, porous copper sponge with the original shape.'),
          no('Pitting', 'Pits are small holes; here whole regions have changed color and become porous.'),
          no('Erosion corrosion', 'Erosion leaves smooth grooves where flow is fast; this attack has changed the metal itself.'),
        ],
      },
      {
        evidence: ['The fittings are made of a common brass with about **40% zinc**, which contains two phases (α and β).'],
        question: 'Why is this brass vulnerable?',
        options: [
          ok('High-zinc brasses, especially their β phase, lose zinc easily', 'Dezincification is worse with more zinc, and the zinc-rich β phase is attacked first.'),
          no('Brass is never affected by water', 'Dezincification of brass in some waters is well known.'),
          no('The copper corroded away', 'The remaining material is copper; it is the zinc that left.'),
        ],
      },
      {
        evidence: ['The plumber suggests replacing the fittings with the same brass.'],
        question: 'What would you recommend instead?',
        options: [
          ok('Use dezincification-resistant brass (with a small arsenic addition) or bronze', 'Small arsenic additions to α brass, or zinc-free bronzes, resist dezincification.'),
          no('Use the same brass with a thicker wall', 'The attack would continue; a thicker wall only delays leaks.'),
          no('Use galvanized steel fittings with the copper pipe', 'Steel coupled to copper corrodes galvanically.'),
        ],
      },
      {
        evidence: ['The building owner asks if the water itself is part of the problem.'],
        question: 'Which water conditions make dezincification more likely?',
        options: [
          ok('Soft, slightly acidic water with high chloride, especially when stagnant or warm', 'These conditions favor zinc dissolution, which is why the problem varies so much between cities.'),
          no('Very pure, neutral water only', 'Pure neutral water is much less aggressive.'),
          no('Water conditions never matter', 'Water chemistry is a major factor in dezincification.'),
        ],
      },
      {
        evidence: ['Other brass parts in the building, such as door handles, look fine.'],
        question: 'Why are the door handles not affected?',
        options: [
          ok('They are not in contact with the corrosive water', 'Selective leaching needs an electrolyte; dry indoor air causes only slight tarnish.'),
          no('Door handles are made of gold', 'They are brass too; the environment is what differs.'),
          no('Handles are thicker', 'Thickness would only slow attack, not prevent it.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: dezincification of high-zinc brass',
      body: [
        'The fittings were made of a two-phase brass with about 40% zinc. In soft, chloride-rich water, zinc was selectively leached, leaving **porous, weak copper**. A **dezincification-resistant brass** or bronze would have avoided it.',
      ],
      lessons: [
        'Pink, porous patches in brass mean dezincification.',
        'Selective leaching removes the more active element from an alloy and leaves a weak skeleton.',
        'Alloy choice (low zinc, arsenic-inhibited α brass, bronze) depends on water chemistry.',
        'The same alloy behaves very differently in different environments.',
      ],
    },
    chapters: ['forms-of-corrosion', 'nonferrous-alloys', 'protection-coatings'],
    sources: ['Fontana, Corrosion Engineering (selective leaching)', 'ASM Handbook, Vol. 13B: Corrosion: Materials (copper alloys)'],
  },
  {
    id: 'wing-crack',
    title: 'The crack at the fastener hole',
    summary: 'A routine inspection finds a signal at a wing fastener hole. Decide how to confirm it and what to do next.',
    kind: 'failure',
    intro: [
      'During a scheduled check of an aging regional airliner, an inspector runs an **eddy current probe** around fastener holes in a lower wing skin made of **2024 aluminum**.',
      'One hole gives a sharp signal change.',
    ],
    steps: [
      {
        evidence: ['The signal looks like those from small reference notches in a calibration block.'],
        question: 'Why was eddy current a good first choice here?',
        options: [
          ok('It is fast, needs no couplant and finds small cracks at holes in conductive metals', 'Eddy current is the standard method for cracks around fastener holes in aluminum skins.'),
          no('It works best on non-conductive materials', 'Eddy current needs a conductive material.'),
          no('It is the only method that works on aluminum', 'Penetrant, ultrasonic and radiography also work on aluminum; eddy current is simply the best fit here.'),
        ],
      },
      {
        evidence: ['The fastener is removed. Under magnification, a tiny crack about **1.5 mm** long runs from the hole edge, perpendicular to the main wing bending stress.'],
        diagram: 'fatigue_surface',
        question: 'What is the most likely cause of this crack?',
        options: [
          ok('Fatigue from repeated wing bending, starting at the hole as a stress concentration', 'Lower wing skins are in tension in flight; each flight adds cycles, and holes concentrate stress.'),
          no('A single overload during landing', 'An overload would not leave a small, stable crack after years of service.'),
          no('A manufacturing scratch only', 'Scratches can help start cracks, but the crack grew by fatigue.'),
        ],
      },
      {
        evidence: ['The engineers check the damage tolerance analysis: the critical crack length at limit load is about **25 mm**.'],
        question: 'What does finding a 1.5 mm crack mean?',
        options: [
          ok('The inspection worked: the crack was found long before it became critical', 'Damage-tolerant design assumes cracks will occur and relies on finding them early, as here.'),
          no('The aircraft was about to crash', 'The crack is far below the critical size.'),
          no('Inspections are pointless', 'This is exactly why inspections exist.'),
        ],
      },
      {
        evidence: ['The repair manual allows the hole to be **reamed oversize** to remove the crack, then **cold expanded** before a larger fastener is fitted.'],
        question: 'Why is cold expansion used?',
        options: [
          ok('It leaves compressive residual stress around the hole, slowing new fatigue cracks', 'Compressive stress around the hole keeps future cracks closed and greatly improves fatigue life.'),
          no('It makes the aluminum harder by heat treatment', 'Cold expansion is a mechanical process, not a heat treatment.'),
          no('It hides the crack from inspectors', 'Reaming removes the crack; cold expansion protects against new ones.'),
        ],
      },
      {
        evidence: ['Other aircraft in the fleet have similar flight hours.'],
        question: 'What should the operator do about the rest of the fleet?',
        options: [
          ok('Inspect the same location on similar aircraft and review the inspection interval', 'One finding may show a fleet-wide trend; sister aircraft should be checked and intervals reviewed.'),
          no('Nothing; one crack is a one-off', 'Fatigue is driven by usage, so aircraft with similar hours may have similar cracks.'),
          no('Ground every aircraft of every type worldwide', 'The response should be targeted and based on evidence.'),
        ],
      },
    ],
    conclusion: {
      title: 'Outcome: an early fatigue crack found and repaired',
      body: [
        'Eddy current inspection found a small **fatigue crack** at a fastener hole, well below the critical size. The hole was reamed and **cold expanded**, and the fleet was checked. This is **damage-tolerant design** working as intended.',
      ],
      lessons: [
        'Eddy current is the go-to method for cracks at holes in aluminum skins.',
        'Fastener holes are stress concentrations where fatigue cracks start.',
        'Inspection intervals come from crack growth: find cracks well before they are critical.',
        'Compressive residual stress (cold expansion, peening) slows fatigue crack growth.',
      ],
    },
    chapters: ['nondestructive-testing', 'fatigue-creep', 'lightweight-alloys', 'fracture-toughness'],
    sources: ['ASM Handbook, Vol. 17: Nondestructive Evaluation and Quality Control (eddy current)', 'Broek, The Practical Use of Fracture Mechanics'],
  },
  {
    id: 'cracked-housing',
    title: 'The housings that cracked after cleaning',
    summary: 'Clear plastic covers on hospital equipment crack within weeks. Find the hidden cause.',
    kind: 'failure',
    intro: [
      'A hospital reports that clear **polycarbonate** covers on new monitoring equipment are cracking around their **screw bosses**. Identical covers in the factory show no problems.',
      'The hospital wipes the equipment several times a day with a **disinfectant** containing alcohol and other solvents.',
    ],
    steps: [
      {
        evidence: [
          'The cracks are fine and sharp, with smooth, glassy fracture surfaces and little sign of stretching. They start where screws press on the plastic.',
        ],
        question: 'What failure mechanism fits best?',
        options: [
          ok('Environmental stress cracking: chemicals plus stress crack a plastic far below its normal strength', 'Brittle-looking cracks at stressed spots after chemical exposure are classic environmental stress cracking.'),
          no('Overload from dropping the equipment', 'Impact damage would be random; these cracks all start at screw bosses after cleaning.'),
          no('Ultraviolet degradation', 'Indoor light causes little degradation, and the factory covers are fine.'),
        ],
      },
      {
        evidence: ['Covers at the factory are not cleaned with this disinfectant, and stress around screws is the same in both places.'],
        question: 'Why are the factory covers fine?',
        options: [
          ok('They have stress but no aggressive chemical, so the combination is missing', 'Environmental stress cracking needs both stress and a chemical that the plastic is sensitive to.'),
          no('The factory is colder', 'Temperature differences are small; the chemical is the key difference.'),
          no('Factory covers are a different color', 'Color is not the cause.'),
        ],
      },
      {
        evidence: ['Measurements show the screws are tightened well above the recommended torque, creating high local stress.'],
        question: 'How does over-tightening contribute?',
        options: [
          ok('Higher stress makes cracking happen faster and with milder chemicals', 'Environmental stress cracking depends on both stress level and the chemical; reducing stress helps a lot.'),
          no('Over-tightening has no effect on plastics', 'Plastics are sensitive to sustained stress, especially with chemicals present.'),
          no('It makes the plastic stronger', 'Extra stress does not strengthen the plastic.'),
        ],
      },
      {
        evidence: ['The hospital cannot change its infection-control procedure.'],
        question: 'Which material change would help most?',
        options: [
          ok('Use a more chemically resistant plastic, such as a copolyester or a polycarbonate blend rated for disinfectants', 'Semicrystalline or specially formulated plastics resist these chemicals much better than amorphous polycarbonate.'),
          no('Use thinner polycarbonate', 'Thinner walls raise stress and make cracking worse.'),
          no('Use the same polycarbonate in a darker color', 'Pigment does not change chemical resistance much.'),
        ],
      },
      {
        evidence: ['The design team also reviews the boss design.'],
        question: 'Which design change also helps?',
        options: [
          ok('Limit screw torque, use larger radii and avoid sharp corners at the bosses', 'Lower and more even stress reduces the driving force for cracking.'),
          no('Add sharp ribs at the bosses', 'Sharp corners concentrate stress.'),
          no('Glue the screws in with a solvent-based adhesive', 'Solvent-based adhesives can themselves cause environmental stress cracking.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: environmental stress cracking of polycarbonate',
      body: [
        'The combination of **high local stress** at over-tightened screw bosses and an **aggressive disinfectant** caused **environmental stress cracking** of the amorphous polycarbonate covers.',
      ],
      lessons: [
        'Environmental stress cracking needs stress plus a chemical the plastic is sensitive to.',
        'Amorphous plastics such as polycarbonate are especially vulnerable to solvents.',
        'Test plastic parts with the real chemicals they will meet in service.',
        'Reduce stress with good design: proper torque, radii and no sharp corners.',
      ],
    },
    chapters: ['polymer-structure', 'viscoelasticity', 'root-cause-analysis'],
    sources: ['Ezrin, Plastics Failure Guide (environmental stress cracking)', 'ASM Handbook, Vol. 11: Failure Analysis and Prevention (polymers)'],
  },
  {
    id: 'heat-sink',
    title: 'Choosing a heat sink',
    summary: 'Pick the material and process for a heat sink on a power electronics module made in large numbers.',
    kind: 'selection',
    intro: [
      'An electric vehicle charger needs a **finned heat sink** to keep its power electronics cool. About **200,000** units a year will be made.',
      'The heat sink must conduct heat well, be light, resist corrosion and be cheap.',
    ],
    steps: [
      {
        evidence: ['Approximate thermal conductivities: copper 400, aluminum 200–235, steel 50, stainless steel 15 W/m·K.'],
        question: 'Which materials make the shortlist?',
        options: [
          ok('Copper and aluminum alloys', 'They conduct heat far better than steels.'),
          no('Stainless steel', 'Its conductivity is far too low for a heat sink.'),
          no('Polypropylene', 'Ordinary plastics conduct heat about a thousand times worse than aluminum.'),
        ],
      },
      {
        evidence: ['Copper has about twice the conductivity of aluminum but is about **3.3 times as dense** and costs several times more per kilogram.'],
        question: 'Which is better for most of the heat sink?',
        options: [
          ok('Aluminum: better conductivity per unit weight and per unit cost', 'For a light, cheap part, aluminum gives more cooling per kilogram and per dollar.'),
          no('Copper everywhere', 'Copper is heavy and expensive; it is used only where heat flux is very high, such as a small base plate.'),
          no('Neither; use steel', 'Steel conducts too poorly.'),
        ],
      },
      {
        evidence: ['The heat sink is a flat base with many long, straight, parallel fins.'],
        question: 'Which process suits this shape at this volume?',
        options: [
          ok('Aluminum extrusion, cut to length', 'Long parts with a constant cross-section are ideal for extrusion, which is cheap at high volume.'),
          no('Machining each heat sink from a solid block', 'Machining so many deep fins would waste material and time.'),
          no('Sand casting', 'Sand casting cannot make thin, closely spaced fins with good finish.'),
        ],
      },
      {
        evidence: ['Extrusion works best with certain alloys.'],
        question: 'Which alloy is a good choice?',
        options: [
          ok('A 6xxx alloy such as 6063', '6063 extrudes easily, has good conductivity and takes anodizing well.'),
          no('A high-strength 7xxx aerospace alloy', '7xxx alloys are harder to extrude and conduct heat less well; strength is not needed here.'),
          no('A high-silicon casting alloy', 'Casting alloys are not designed for extrusion and conduct less well.'),
        ],
      },
      {
        evidence: ['The charger will be outdoors in all weather.'],
        question: 'How should the surface be finished?',
        options: [
          ok('Anodize it, which protects against corrosion and can improve heat radiation', 'Anodizing grows a protective oxide; a dark finish also radiates heat better.'),
          no('Leave it bare and polished', 'Bare aluminum will corrode slowly outdoors, and polished metal radiates heat poorly.'),
          no('Coat it with a thick insulating paint', 'A thick insulating coating would block heat flow.'),
        ],
      },
    ],
    conclusion: {
      title: 'Choice: extruded and anodized 6063 aluminum',
      body: [
        'An **extruded 6063 aluminum** heat sink, cut to length and **anodized**, gives good conductivity, low weight and low cost at high volume. A small **copper insert** can be added under the hottest chips if needed.',
      ],
      lessons: [
        'Screen on the key property first (thermal conductivity), then rank by weight and cost.',
        'Constant cross-sections point to extrusion.',
        'Choose alloys that suit the process as well as the job.',
        'Surface treatments can add corrosion resistance and even improve function.',
      ],
    },
    chapters: ['process-selection', 'optical-thermal', 'nonferrous-alloys', 'selection-tradeoffs'],
    sources: ['Ashby, Materials Selection in Mechanical Design', 'Kalpakjian & Schmid, Manufacturing Engineering and Technology (extrusion)'],
  },
  {
    id: 'bone-plate',
    title: 'Choosing a bone fixation plate',
    summary: 'Select a material for plates that hold a broken forearm bone while it heals.',
    kind: 'selection',
    intro: [
      'A company is designing **plates and screws** to hold broken forearm bones together during healing. The plates must be strong, safe in the body and easy for surgeons to bend to fit the bone.',
    ],
    steps: [
      {
        evidence: ['The plate must carry repeated loads for months while the bone heals.'],
        question: 'Which property matters most for safety during healing?',
        options: [
          ok('Fatigue strength in body fluids', 'Plates see thousands of load cycles while the bone heals; most plate failures are fatigue.'),
          no('Electrical conductivity', 'Conductivity is not relevant to holding bone.'),
          no('Color', 'Color does not affect function.'),
        ],
      },
      {
        evidence: ['Candidates: **316L stainless steel**, **titanium alloy** (Ti-6Al-4V), **cobalt–chromium alloy**, and a **biodegradable polymer** (PLA).'],
        question: 'Which candidate is ruled out for a load-bearing forearm plate?',
        options: [
          ok('The biodegradable polymer', 'Resorbable polymers are much weaker and less stiff; they are used for small, low-load fractures, not forearm shafts.'),
          no('Titanium alloy', 'Titanium alloys are strong, fatigue resistant and biocompatible.'),
          no('316L stainless steel', 'Stainless steel plates are widely used and well proven.'),
        ],
      },
      {
        evidence: ['Elastic moduli: bone about 20 GPa, titanium alloy about 110 GPa, stainless steel about 200 GPa, cobalt–chromium about 230 GPa.'],
        question: 'Why might a lower modulus be an advantage?',
        options: [
          ok('A plate closer to bone stiffness shares more load with the bone, reducing stress shielding', 'Bone needs load to stay strong; very stiff plates can carry too much load and let bone weaken.'),
          no('Lower modulus always means lower strength', 'Modulus and strength are different properties; titanium alloys are both strong and less stiff.'),
          no('Modulus does not matter for implants', 'Stiffness affects how load is shared with healing bone.'),
        ],
      },
      {
        evidence: ['Surgeons must bend the plate during surgery to fit each patient\'s bone.'],
        question: 'Which consideration does this add?',
        options: [
          ok('Enough ductility to be bent without cracking', 'Plates must be shaped in the operating room, so ductility matters as well as strength.'),
          no('The plate must be as brittle as possible', 'A brittle plate would crack when bent.'),
          no('The plate must be magnetic', 'Magnetism is unwanted because it interferes with imaging.'),
        ],
      },
      {
        evidence: ['Titanium costs more but has better corrosion resistance and lower modulus; stainless steel is cheaper and easier to bend.'],
        question: 'What is a sensible outcome?',
        options: [
          ok('Offer titanium alloy as the main choice, with stainless steel as a lower-cost option', 'Both work; titanium suits demanding cases and patients with nickel allergy, while stainless steel keeps costs down.'),
          no('Choose cobalt–chromium because it is the stiffest', 'High stiffness is a drawback here, and cobalt–chromium is hard to bend.'),
          no('Use the polymer to avoid a second operation', 'The polymer cannot carry the loads in a forearm shaft.'),
        ],
      },
    ],
    conclusion: {
      title: 'Choice: titanium alloy plates (stainless steel as a budget option)',
      body: [
        '**Titanium alloy** plates combine fatigue strength, corrosion resistance and a lower modulus that reduces **stress shielding**. **316L stainless steel** remains a proven, cheaper alternative that is easy to contour.',
      ],
      lessons: [
        'Implant selection starts with biocompatibility and fatigue in body fluids.',
        'Stiffness matching with bone reduces stress shielding.',
        'Surgical handling (bending) is a real design requirement.',
        'Often two materials suit different patients and budgets.',
      ],
    },
    chapters: ['metallic-implants', 'biocompatibility', 'biodegradable-materials', 'selection-tradeoffs'],
    sources: ['Ratner et al., Biomaterials Science (orthopedic implants)', 'Park & Lakes, Biomaterials: An Introduction'],
  },
  {
    id: 'cutting-tool',
    title: 'Choosing a cutting tool',
    summary: 'A machine shop must cut hardened steel quickly. Pick the right tool material.',
    kind: 'selection',
    intro: [
      'A machine shop turns **hardened steel shafts** (about 60 HRC) to their final size. They currently grind them, which is slow, and want to switch to **hard turning** with a cutting tool instead.',
    ],
    steps: [
      {
        evidence: ['At the cutting edge, temperatures can exceed **1000 °C** and contact stresses are very high.'],
        question: 'Which property is most essential for the tool?',
        options: [
          ok('Hot hardness: staying much harder than the workpiece at high temperature', 'A tool must stay harder than the work material at cutting temperature, or it wears and deforms rapidly.'),
          no('Low density', 'Tool weight does not matter.'),
          no('High electrical conductivity', 'Conductivity is not important for cutting.'),
        ],
      },
      {
        evidence: ['Candidates: **high-speed steel**, **cemented carbide**, **ceramic** (alumina-based), **cubic boron nitride**, and **diamond**.'],
        question: 'Why is high-speed steel unsuitable here?',
        options: [
          ok('It softens at high cutting temperatures and is barely harder than the workpiece', 'High-speed steel loses hardness above about 600 °C and is close to 60 HRC itself.'),
          no('It is too expensive', 'High-speed steel is actually inexpensive.'),
          no('It cannot be sharpened', 'It sharpens well; it is just not hard enough here.'),
        ],
      },
      {
        evidence: ['Diamond is the hardest material known.'],
        question: 'Why is diamond not used to cut steel?',
        options: [
          ok('Carbon from diamond dissolves into hot iron, so the tool wears quickly by chemical reaction', 'Diamond is excellent for aluminum and composites, but at high temperature it reacts with iron.'),
          no('Diamond is too soft', 'Diamond is the hardest material.'),
          no('Diamond cannot be shaped into a tool', 'Diamond tools are common for non-ferrous materials.'),
        ],
      },
      {
        evidence: ['**Cubic boron nitride** is the second hardest material and does not react with iron.'],
        question: 'What is the best choice for hard turning?',
        options: [
          ok('Cubic boron nitride inserts', 'Cubic boron nitride keeps its hardness at high temperature and resists iron, making it the standard tool for hard turning.'),
          no('Uncoated high-speed steel', 'It is too soft for hardened steel.'),
          no('Diamond inserts', 'Diamond reacts with iron at cutting temperatures.'),
        ],
      },
      {
        evidence: ['Cubic boron nitride is brittle and expensive.'],
        question: 'How should the process be set up to protect the tool?',
        options: [
          ok('Use a rigid machine, a strong edge preparation and steady cuts without interruptions', 'Brittle tools chip under vibration and impact, so rigidity and edge preparation matter.'),
          no('Use the lightest, most flexible machine available', 'Vibration would chip the brittle tool.'),
          no('Cut with frequent heavy impacts', 'Impacts quickly chip brittle tools.'),
        ],
      },
    ],
    conclusion: {
      title: 'Choice: cubic boron nitride inserts for hard turning',
      body: [
        '**Cubic boron nitride** combines very high **hot hardness** with **chemical stability against iron**, so it can turn hardened steel quickly. **Diamond** stays the choice for aluminum and composites; **carbides** suit softer steels.',
      ],
      lessons: [
        'Tool materials must stay much harder than the workpiece at cutting temperature.',
        'Chemical compatibility matters: diamond and iron react.',
        'Hard tool materials are brittle, so machine rigidity and edge design matter.',
        'Process and material are chosen together.',
      ],
    },
    chapters: ['wear-tribology', 'process-selection', 'ceramic-structures', 'plasticity-hardness'],
    sources: ['Trent & Wright, Metal Cutting', 'Kalpakjian & Schmid, Manufacturing Engineering and Technology (cutting tools)'],
  },
]
