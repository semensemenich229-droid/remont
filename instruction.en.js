// Instruction "from bare walls to tiles". Version 7 (29.11): feedback from ChatGPT (4/10), Gemini (6/10 → 7.5/10), Rambo (7/10 → 8/10), ChatGPT (4 → 8.5/10) taken into account.
// IMPORTANT: all figures are approximate. The main documents: the technical data sheet for YOUR material + the DBN. Electrical work is done by a qualified electrician.
window.INSTR_DISCLAIMER_EN = 'All figures, times and consumption rates here are approximate and depend on the base, the material and the weather. The main document for every material is the manufacturer technical data sheet (Ceresit, Knauf, Mapei and others). Norms: DBN V.2.5-64 (water supply and sewerage), DBN V.2.5-23:2025 and DSTU HD 60364-7-701 (electrics, bathroom). Electrical work is done by a qualified electrician. This instruction does not replace a design, the current building norms and the manufacturer technical data sheets. If you are unsure about the base, the slab, the electrics, the waterproofing or the sewerage, call a specialist.';
window.INSTR_GENERAL_EN = [
  ['Temperature and conditions', 'All wet processes (primer, plaster, screed, waterproofing, adhesive, grout) are usually carried out at +5…+30 °C, without draughts and direct sun, on a base that is not frozen. See the exact range in the material data sheet.'],
  ['Approvals', 'Moving the wet zone, merging rooms into one bathroom, interference with the riser and the load-bearing structures require a design and approvals. Do not start without them, otherwise you will have to put everything back.'],
  ['Chasing (cutting grooves)', 'Horizontal chases are not made in load-bearing walls. The size of the chase depends on the cable, the laying method, the wall construction and the fire requirements (for 3×2.5 it is roughly about 20×20 mm), slabs are not chased (especially the ceiling of a panel building), and reinforcement is not cut. Ask the designer about the Ukrainian norm.'],
  ['Hidden works', 'Before you close a chase, a screed or a wall, photograph every route (with a tape measure) and draw a diagram on paper. It will be useful for repairs and in a dispute.'],
  ['Electrical zones in the bathroom', 'According to DSTU HD 60364-7-701: zone 0 (inside the tub) only 12 V, IPX7; zone 1 (above the bath or the shower up to 2.25 m) only special appliances IPX4; zone 2 (60 cm from zone 1) luminaires, sockets are forbidden, IPX4; outside zones 0–2 sockets only through an RCD of not more than 30 mA (the new editions of the standard have no separate "zone 3"). The zones are tied to the bath, the shower tray and the splash zone. Supplementary equipotential bonding is required. Whether sockets and appliances are allowed in each zone depends on the type of equipment and the current edition of the norms: check DBN V.2.5-23 and DSTU HD 60364-7-701 and have the electrician do the calculation.']
];
window.INSTR_ORDER_NOTE_EN = {
  title: 'Where to start: walls or floor?',
  text: 'There is no hard rule, it depends on the site. Separate two kinds of work: BASE WORK (wall plaster, floor screed) and FINISHING WORK (waterproofing, tiles). Choose your case:',
  cases: [
    ['There is a pit in the floor, the floor is broken, you cannot walk on it, water leaks', 'First the FLOOR base: find out the cause of the damage and the condition of the slab, fill with compaction, the drain, the screed. Then the base plaster on the walls.'],
    ['The floor is generally fine, but the walls are crooked', 'First the base plaster on the WALLS, then the floor screed: you will not damage the screed with mortar and buckets.'],
    ['Everything is roughly even, there is no difference', 'Choose whatever is more convenient. If you want an even clean floor under your feet: floor first and cover it with a plastic sheet. If you want a dry clean area for mixing: walls first.'],
    ['Finishing work', 'Waterproofing, then tiling: usually the walls, then the floor. The order depends on the construction of the shower, the drain and the bath: see the layout and the data sheet.']
  ]
};
window.INSTR_EN = [
  {
    id: 1, title: 'Inspection and preparation', time: '0.5–1 day', wait: 'not needed', diagram: 'plan',
    why: 'Until you have measured and checked the base, you cannot calculate the material or choose the order of work. A mistake at this step turns into extra money and rework.',
    skip: 'You will buy the wrong material and will have to cut off the bumps or add a layer. A damp wall will tear off the plaster and the tiles.',
    safety: ['Gloves, glasses when knocking off the old covering.', 'Before chasing, make sure where the hidden pipes and cables run (house drawing, detector). If in doubt, switch off the electricity.'],
    materials: ['Laser level or water level', 'Rule 2 m, tape measure, plumb line', 'Moisture meter (if you have one)', 'Chalk, marker, phone for photos'],
    steps: [
      'Photograph the initial state of the walls, the floor, the ceiling, the pipes and the cables. The photos will be useful in a dispute and for the marking out.',
      'Measure every wall, the diagonals and the corners. In old houses the room is often not rectangular, and you need to know this before the tile layout. Enter the dimensions into the calculator.',
      'Choose a reliable permanent datum point (door threshold, slab outside the work area) and from it mark a control horizontal line on the walls with a laser level around the whole perimeter (conveniently +1.0 m from the datum). The finished floor lies 1.0 m BELOW this line (the line minus 1.0 m). Lay out the build-up (tile with adhesive, waterproofing, screed) DOWN from the finished floor mark, towards the base. Do not measure a metre up from the existing uneven floor. Example: the line is 1000 mm above the future finished floor; tile with adhesive 15 mm, waterproofing 2 mm, screed 50 mm. Then the finished floor is 1000 mm below the line, the top of the screed is 1017 mm below the line, the bottom of the screed is 1067 mm below the line. This is not a "zero": from this line you measure the heights of the screed, the tiles and the plumbing fixtures.',
      'Check the walls and the floor with a 2 m rule in different places and measure how far the wall deviates from the chosen plane. Find the most protruding point and calculate the layer thickness in several places.',
      'Check the floor base: tap it, look for cracks and hollows, measure the height differences (if the difference is more than 20 mm over 2 m, the base must be repaired), assess the load-bearing capacity of the slab under the fill and the condition of the old waterproofing.',
      'Check the moisture. A 50×50 cm plastic sheet for 24 hours gives only a rough answer (condensation from a temperature difference cannot be told apart from capillary moisture). A moisture meter is better: for cement bases the guide value is not more than 4% by mass (the measuring method, for example the carbide CM method, and the limit value come from the data sheet of the adhesive and the waterproofing). There are many causes of damp: a pipe leak, condensation, capillary moisture, poor ventilation, wall joints. Find the cause before starting work.',
      'Determine the wall material: brick, aerated concrete block, shell rock, concrete. The primer and the plaster depend on it.',
      'Check the Ø110 sewer riser (verticality, fixing, cleanout, ventilation) and the ventilation duct: check the draught with a sheet of paper with the window slightly open, without confusing it with back draught.',
      'Decide the order of work (see the block "Where to start") and draw on paper a layout of the fixtures taking the door and the access for maintenance into account.'
    ],
    recipes: [],
    checks: ['Control mark marked around the perimeter', 'Dimensions of every wall and the corners written down', 'No moisture and no leaks, the cause is clear', 'The wall material and the condition of the floor base are known', 'Photos taken'],
    mistakes: ['Did not make the control mark and then argue about the tile height.', 'Laid tiles on a damp wall.', 'Did not check the ventilation duct and the verticality of the riser.', 'Chased the walls without knowing where the hidden pipes and cables run.'],
    variants: ['Aerated concrete block: absorbs a lot of water, see the primer in the data sheet.', 'Shell rock: uneven, dries longer.', 'Old house: tap the plaster, knock off the hollow areas.']
  },
  {
    id: 2, title: 'Base plumbing and electrics', time: '2–4 days', wait: 'pressure test and check BEFORE closing the chases; plaster after that', diagram: 'sewer',
    why: 'Pipes and cables are hidden under the plaster and the screed. Everything that is hidden must be checked and tested before closing: opening it later is expensive.',
    skip: 'A leak in the wall or under the screed will show up only after the tiles. You will have to break everything.',
    safety: ['Electrical work is done by a qualified electrician: switch off the supply, check that there is no voltage.', 'Glasses and gloves when chasing, a respirator against dust.', 'When soldering PPR keep to the temperature and be careful with the soldering tool.'],
    materials: ['Sewer pipe Ø50 and Ø110, 45° bends, 45° tees, cleanout, floor drain, sealing collars', 'PPR pipe 20/25 (or multilayer metal-plastic), fittings, union couplings, valves', 'Cable according to the electrician design (usually copper VVGng-LS), back boxes', 'Clips, pipe clamps, pipe insulation', 'Plugs on the pipe ends', 'WC installation frame (if you fit one)'],
    steps: [
      'Place the fixtures and mark the points of the water and sewer outlets on the walls and the floor. The site diagram shows typical heights, but look at the data sheet of your mixer tap, toilet and washbasin.',
      'Sewer: lay the pipes in the floor preparation or screed (do not chase or weaken the floor slab) with a fall. Falls according to DBN V.2.5-64: Ø110 about 2 cm/m (0.02), Ø50 about 3–3.5 cm/m (up to 0.035 according to the DBN table). Check against the design and the calculation. For all fixtures except the toilet it is easier to use Ø50. Assemble the turns from two 45° bends. No backfalls.',
      'Fit the cleanout on the riser, the reducer to Ø110 for the toilet, the drain in the shower. For now fit the drain provisionally: you will tie its height to the final thickness of the layers (screed, waterproofing, adhesive, tiles) at stage 5 before pouring.',
      'Where pipes pass through walls and slabs, fit sleeves and seal the gap with an elastic material. Fix the pipes with clamps. The spacing depends on the material, the sockets, the temperature and the manufacturer instructions (often Ø50 about 0.5 m, Ø110 about 0.8–1 m).',
      'Fill the sewer with water and check that there are no seeps. The riser ventilation is taken out above the roof according to the design. An air admittance valve is allowed only if the design permits it.',
      'Water: lay the cold and the hot pipe (PPR soldering or multilayer metal-plastic). Look at the connection diagram of your own mixer tap (usually hot on the left, cold on the right, 150 mm). Choose the pipe insulation by the task: against condensation on the cold pipe and against heat losses on the hot pipe. PPR expansion is compensated by free movement and sleeves, not by insulation.',
      'Fit and test the installation frame (if there is one) now, before the plaster and the tiles.',
      'Pressure testing of the water supply: take the pressure, the holding time and the allowed drop from the data sheet of the pipes and fittings and from DBN V.2.5-64 (for many systems it is about 1.5 times the working pressure, but do not take the figure without the data sheet: too much pressure can damage the joints). The method and the acceptance criteria (including the allowed pressure drop) come from the data sheet of the pipe system and the DBN, there are no universal figures. Gauge at the lowest point, photograph the result. Do not close the chases before a successful test.',
      'Electrics: the electrician selects the circuits, the circuit breakers and the RCDs according to the design and DBN V.2.5-23:2025 (residual current protection of not more than 30 mA for socket circuits and bathroom circuits according to the design). Keep to the bathroom electrical zones according to DSTU HD 60364-7-701 and to the supplementary equipotential bonding according to the design. Check the cables and the protection BEFORE closing the walls.'
    ],
    recipes: ['Pressure test: parameters only according to the pipe data sheet and the design.'],
    checks: ['Water supply pressure test passed', 'Sewer tested with water, no seeps', 'Outlet heights match the diagram and the fixture data sheets', 'Electrical circuits labelled and checked by the electrician before closing the walls', 'Installation frame fixed and checked'],
    mistakes: ['Backfall: water stands, blockage.', 'One 90° corner instead of two 45° in the sewer.', 'Closed the chases without a pressure test.', 'Chose the cable cross-sections and the RCDs "by Gemini" without an electrician.'],
    variants: ['Floor in a pit: compact the base so the pipe does not sag.', 'Boiler above the bath: connect according to the pipe markings in the data sheet.', 'No mains water pressure: this is solved by a pump or a booster set, a separate design.']
  },
  {
    id: 3, title: 'Priming the walls', time: '1 day', wait: 'according to the primer data sheet (often 2–4 hours, bonding primer longer)', diagram: 'wall',
    why: 'The primer binds the dust, reduces absorption and improves the bond. Without it a dry wall drinks water from the mortar and the plaster loses strength.',
    skip: 'The plaster may crack or come off.',
    safety: ['Glasses, gloves, ventilation.', 'Do not prime a weak, flaking base: clean it first.'],
    materials: ['Primer for the chosen plaster (deep-penetrating for absorbent bases; bonding primer (Betonkontakt) for smooth dense ones). Consumption according to the label', 'Roller, brush, container', 'Brush, vacuum cleaner'],
    steps: [
      'Clean the walls of dust, stains, old paint and flaking layers, dust off carefully with a vacuum cleaner: dust under the primer causes delamination. Conditions: about +5…+30 °C, no draughts.',
      'Choose the primer by three things: the absorbency of the wall, compatibility with the plaster and compatibility with the following layers (including the waterproofing). The manufacturer writes this in the data sheet. Primer is not applied on dusty, crumbling and weak layers: first scrape down to a sound base.',
      'Apply as many coats with a roller or a brush as the instructions say (an excess forms a film and worsens the bond). No puddles and no runs.',
      'Wait for complete drying according to the data sheet. Check: the surface is even, without a sticky film and without weak areas.'
    ],
    recipes: ['Dilution and consumption only according to the label of the specific primer.', 'Damping a dry wall down with water is allowed only if the technology of the chosen mortar provides for it.'],
    checks: ['No dust and no weak areas', 'No puddles and no film', 'The drying time observed'],
    mistakes: ['Bonding primer on a loose dusty wall.', 'Did not let the primer dry.', 'Forgot the corners and the joints.'],
    variants: ['Aerated concrete block: primer according to the plaster manufacturer recommendation.', 'Smooth monolithic concrete: bonding primer only if the plaster or adhesive data sheet allows it.', 'Damp wall: first find and remove the cause.']
  },
  {
    id: 4, title: 'Plastering the walls', time: '2–3 days', wait: 'according to the plaster data sheet (guide 1–2 weeks for every 10 mm of cement plaster, judge readiness by the residual moisture)', diagram: 'wall',
    why: 'To level the walls under the tiles and to make a sound base. Both the waterproofing and the tiles go onto something even and sound.',
    skip: 'You will have to level the tiles with a thick layer of adhesive: expensive and unreliable.',
    safety: ['Glasses, gloves, respirator when mixing dry mixes.', 'Scaffolding and trestles stable, on a suitable base.'],
    materials: ['For a beginner a factory-made cement plaster is simpler and more reliable (for example Ceresit CT, Knauf) according to the data sheet: consumption and thicknesses are there', 'Home-made mortar (experience needed): M500 cement and clean sand', 'Beacons (screed guides), plaster rule 2 m', 'Mesh, dowels (if required by the system)', 'Trowel, float, half-float, bucket, mixer'],
    steps: [
      'Prime the walls (stage 3).',
      'Spatter coat (if the technology requires it): throw a thin layer of liquid mortar about 3–5 mm onto the wall for the bond (check the thickness in the data sheet), let it set.',
      'Mesh: use it if the system, the base or the thickness requires it. The fixing depends on the base (brick, aerated concrete block, concrete) and on the type of mesh, see the manufacturer recommendation.',
      'Beacons: set them vertically by plumb line and level, the spacing smaller than the length of the rule so that it rests on both beacons with a margin (with a 2 m rule the spacing is about 1.5 m, a margin of 25 cm on each edge). Check the plane.',
      'Apply the mortar between the beacons from bottom to top. The thickness per pass is set by the data sheet (for many cement mixes up to 20 mm). Thicker — in several passes according to the technology of the specific mix.',
      'Drag the rule over the beacons from bottom to top, fill the hollows.',
      'Do the floating and the corners when the mortar has set: judge by the state of the mortar, not by a timer. Metal beacons are removed according to the system, and the grooves are filled with a compatible mortar.',
      'Curing: for 2–3 days keep it damp and protect it from draughts and sun, otherwise shrinkage cracks appear (the regime according to the manufacturer recommendation).'
    ],
    recipes: ['Home-made cement-sand mortar: guide 1 part M500 cement : 3 parts sand by volume. The sand must be clean, and there must be just enough water for the mortar to stay on the trowel. The recipe depends on the sand, the additives and the thickness. A beginner is better off with a factory-made mix.', 'Spatter coat: the consistency of thin sour cream. Gypsum mixes: according to the bag, but in the wet bathroom zone only a cement-based system.'],
    checks: ['Rule 2 m: the gap within the design tolerance (guide 2–3 mm)', 'Corners 90°, verticality by plumb line, the door reveal slopes in place', 'No dull hollows when tapped', 'No cracks after setting'],
    mistakes: ['Mortar too stiff, without water.', 'No curing: the plaster burns.', 'Tiles laid earlier than the period stated by the manufacturer.', 'The beacons are crooked.'],
    variants: ['Aerated concrete block: primer and mesh according to the system, especially at the joints of different materials.', 'Thick layer: reinforcement according to the system recommendation, several passes.', 'Gypsum is allowed in dry zones if the manufacturer permits it, in the wet zone a cement-based system is needed.']
  },
  {
    id: 5, title: 'Floor: base, drain, screed', time: '1–2 days', wait: 'according to the screed data sheet, guide up to 28 days for a screed under adhesive and waterproofing (for cement waterproofing according to the data sheet sometimes 7 days are enough, look at the residual moisture); residual moisture according to the requirement of the waterproofing and adhesive manufacturer', diagram: 'floor',
    why: 'The floor base must be sound, even and without settling. The waterproofing and the tiles go onto the screed.',
    skip: 'The tiles will crack, the floor will settle, water will go under the floor.',
    safety: ['Gloves, glasses, respirator when mixing.', 'Compaction with a plate compactor: ear protection, safety boots.'],
    materials: ['Fill (crushed stone, sand) according to the depth and the ground', 'XPS boards (thickness by calculation)', 'Plastic sheet or waterproofing according to the construction', 'Perimeter strip (damping tape) around the perimeter', 'Mesh (if required by the system)', 'M500 cement, sand or a factory-made screed mix', 'Beacons, rule, plate compactor or tamper'],
    steps: [
      'If the order "walls first" was chosen, the walls are already plastered by this stage (the perimeter strip and the plastic sheet run onto the walls). Choose the floor construction: (A) on a concrete slab; (B) on the ground with a fill; (C) over a heated room. For B and partly A you need a fill and insulation, for C insulation is often not needed.',
      'If there is a pit or a recess in the floor: remove the rubbish, fill in layers with compaction according to the depth and the ground. Remember the load: 0.5 m of crushed stone is about 700–1000 kg per m² (crushed stone about 1.3–1.6 t per m³), in a flat and on a slab light fills are used (expanded clay) and the load is calculated. If the pit is in the slab itself or the ground is collapsible, a specialist or a design is needed. The thickness and the composition of the fill are set by the construction, not by fixed 100 + 50 mm.',
      'Install the drain body finally at the calculated level before pouring (taking the screed, the waterproofing, the adhesive and the tiles into account; you will adjust the grate or the frame to the tiles later), check that the connection to the sewer is tight, leave access to the cleanout part and room for the waterproofing. After the waterproofing, do not change the height any more.',
      'For a floor on the ground the order is: base, fill, waterproofing/vapour barrier, XPS insulation (if required by the calculation), a separating plastic sheet on top under the screed. Over a heated room insulation is often not needed. Laps and the turn-up onto the walls according to the system.',
      'Perimeter strip along all the walls and around the columns.',
      'Underfloor heating: only the cable in the screed and the water circuit are installed at this stage (before pouring, with testing). The electric mat in the tile adhesive is installed later, at stage 8 (see stage 6).',
      'Reinforcement: mesh or fibre according to the chosen system. Mesh does not replace the correct thickness and technology.',
      'Set the beacons to the control mark taking the fall in the shower zone towards the drain into account (guide 1.5–2 cm per metre only in the shower zone, no backfalls, check with the laser, not in the whole room). Make movement joints where required.',
      'Pour the screed between the beacons, drag it with the rule, float it.',
      'Curing according to the technology: plastic sheet and damping, do not walk on it until it has gained strength. Check the level marks and the thickness of every layer.'
    ],
    recipes: ['Cement-sand screed: guide 1 part M500 : 3 parts sand, thickness usually from 40 to 60 mm, above the pipe not less than 30 mm, above the heating element exactly as much as the system data sheet requires.', 'Screed 1 cm: about 19 kg of dry mix per 1 m² (a very rough guide, the density depends on the mix composition).', 'Self-levelling compound: take the minimum and the maximum thickness from the data sheet of the specific mix.'],
    checks: ['Rule 2 m: design tolerance (guide 2–3 mm)', 'In the shower zone a fall towards the drain and the water does not stand', 'No cracks', 'The moisture is sufficient for the next layer according to the waterproofing data sheet', 'The drain is tight and at the right height'],
    mistakes: ['Did not compact the fill.', 'Forgot the perimeter strip.', 'Did not keep the thickness above the pipe according to the system.', 'Did not cure the screed.', 'Dried the screed with a heat gun, a hairdryer or the underfloor heating.', 'Made a fall over the whole room although it is needed only in the shower.'],
    variants: ['Pit up to 0.5 m: in layers with compaction, on a sound base.', 'Underfloor heating: insulation by calculation and the technology of stage 6.', 'Floor on the ground: waterproofing and insulation are mandatory according to the construction.']
  },
  {
    id: 6, title: 'Underfloor heating', time: '0.5–1 day', wait: 'cable in the screed: according to the screed data sheet; mat in the tile adhesive: according to the adhesive data sheet; switch on only after full curing', diagram: 'floor',
    why: 'Comfort and floor drying. You choose one type, and the INSTALLATION TIME depends on it: the cable in the screed and the water circuit are installed at stage 5 before the screed is poured; the electric mat in the tile adhesive is installed after the waterproofing together with the tiles (stage 8).',
    skip: 'If you decide to add it later, you will have to break the tiles and the screed.',
    safety: ['Connection and testing of the electrics is done by a qualified electrician.', 'Do not switch on the heating cable earlier than the period and do not heat it abruptly: the scheduled warm-up according to the schedule from the system data sheet is allowed, doing it on your own is not.', 'Do not cut the heating core.'],
    materials: ['Mat or cable, power according to the heat losses and the data sheet (guide 150–180 W/m²; more on the ground floor over the ground)', 'or a water circuit: 16 mm pipe, manifold, mixing unit', 'Corrugated conduit Ø16 for the sensor', 'Thermostat', 'Adhesive as required by the system or a self-levelling compound'],
    steps: [
      'Lay out the heated area. Take the offsets from the walls and the fixtures from the heater data sheet (guide 100–150 mm). Putting heating elements under the bath and the toilet is pointless (see the system data sheet).',
      'Lay the Ø16 corrugated conduit for the sensor: smooth bends (radius according to the system documentation), the end plugged, positioned between the heating runs. According to the system data sheet the sensor must be replaceable through the conduit.',
      'Cable: fix it with mounting tape, calculate the spacing from the cable length: spacing in cm = NET heating area × 100 / length (without the bath, the toilet, the furniture and the offsets), within the manufacturer tolerances. If you put in the area of the whole room, the spacing will be wrong.',
      'Watch the bending radius and do not let the heating core cross itself, go round the seam and the drain according to the data sheet. Mat (at stage 8, after the waterproofing): unroll it according to the plan, cut only the mesh, do not cut the heating core. The adhesive must fully surround the mat without air pockets, the thickness according to the height of the mat and the tile.',
      'Check the electrics: the resistance of the heater and the insulation resistance with a megohmmeter before pouring, during and after. Write the results down.',
      'Pour the self-levelling compound or the screed according to the technology of the specific system: the thickness above the element according to the data sheet, not "universal 30–50 mm".',
      'Fit the thermostat usually outside the bathroom (inside only in an allowed zone and with the right IP rating, according to the electrician design), connect it through the protection according to the design.',
      'Switch on only after the slowest layer has fully cured (screed at least 28 days, then adhesive and grout). First warm-up according to the system data sheet: start at a low temperature and raise it in steps (often about 5 °C per day), hold at maximum, let it cool. The manufacturer gives the exact schedule.'
    ],
    recipes: ['Calculate the power for the free area, without the area under the fixtures.'],
    checks: ['Core and insulation resistance measured and written down', 'The sensor can be pulled out and works', 'The layout diagram photographed', 'The electrician has accepted the connection'],
    mistakes: ['Cut the heating cable.', 'Switched on before curing.', 'Put the mat under the bath.', 'Switched on on their own and abruptly to speed up the drying of the adhesive.'],
    variants: ['Water: manifold, mixing unit, agreement with the boiler, a separate design.']
  },
  {
    id: 7, title: 'Waterproofing', time: '1–2 days', wait: 'according to the data sheet: intervals between coats and readiness for tiles', diagram: 'hydro',
    why: 'The main protection of the house against leaks from the bathroom. Tiles and grout alone do not stop water.',
    skip: 'Water will go under the tiles, the walls and the slab will get wet, mould will appear.',
    safety: ['Gloves, glasses, ventilation.', 'Do not fill water for the test without level control and a way to drain it in an emergency.'],
    materials: ['Liquid-applied waterproofing (acrylic or cement-polymer) — consumption according to the data sheet of the specific product', 'Tape 120 mm (see the system for the width and the type)', 'Collars on the pipe outlets and a drain collar', 'Brush, roller, trowel', 'Primer'],
    steps: [
      'The base must be sound, without dust. Moisture and priming according to the data sheet (acrylic ones usually on a dry base, cement ones can go on a damp but not wet base).',
      'Drain: a compatible collar, a correct connection to the flange or the clamping ring.',
      'Internal and external corners, the wall–floor junction, the pipe penetrations: the tape and the collars are embedded into the first fresh coat.',
      'If the walls are moisture-resistant gypsum board (GKLV), a separate system is needed: joints, screws, primer and elastic waterproofing according to the data sheet. Apply the first coat with a brush or a roller. Zones: the floor all over with a turn-up onto the walls of not less than 200 mm (the height is set by the system and the design); a shower without a tray — up to the height of the direct water impact taking the shower head and the screen into account (guide up to 2–2.2 m) plus a margin to the sides (steam and splashes can rise higher, the height is set by the design); at the bath not less than 500 mm above the rim (higher in the splash zone). Behind the washbasin 500–600 mm up and 300 mm to the sides.',
      'Wait for the interval according to the instructions (often 3–6 hours, but not for all materials).',
      'Apply the second coat perpendicular to the first. Check that the coating is continuous without gaps.',
      'Flood test: first plug the drain with a stopper (otherwise the water runs into the sewer and the test lies), check the drain joint. Do it only if the data sheet directly allows it and it is safe for the structure (on a slab in a multi-storey building agree it first), after full curing, with a layer of 20–30 mm for 24 hours, the acceptance criterion according to the design and the waterproofing data sheet, measure the level from a fixed mark, inspect from below and along the perimeter, after the test drain the water with level control and with a way to drain it in an emergency. Many compounds are not designed for standing water without tiles.',
      'Before the tiles make sure that the adhesive and the waterproofing are compatible and protect the coating from damage.'
    ],
    recipes: ['Cement-polymer two-component: mix the components strictly according to the data sheet.'],
    checks: ['No gaps and no thin spots', 'The tape and the collars are embedded', 'The drain joint is tight', 'The test passed (if it was done)'],
    mistakes: ['One coat instead of two.', 'Not turned up onto the walls.', 'The collars and the drain not treated.', 'Applied on a dusty or weak base.', 'Did not check compatibility with the adhesive.'],
    variants: ['Shower without a tray: the walls up to the height of the water flow plus a margin.', 'Sheet membrane: on large areas and complicated joints.', 'Movement joints: separate elastic tapes according to the system.']
  },
  {
    id: 8, title: 'Tiles: walls and floor', time: '4–7 days', wait: 'until grouting according to the adhesive data sheet', diagram: 'tile',
    why: 'The final covering. The look and the durability depend on how carefully it is done.',
    skip: '—',
    safety: ['When cutting with an angle grinder: glasses, hearing protection, respirator; wet cutting or dust extraction is better.', 'Gloves when working with adhesive.'],
    materials: ['Tiles with a margin (guide 10% for straight laying, more for diagonal)', 'Tile adhesive: class for the tile, the base, the format and the underfloor heating (for example C2, C2TE, S1 for heated floors)', 'Notched trowel for the tile format', 'Tile spacers or a tile leveling system', 'Level, rule, tile cutter, angle grinder, suction cups'],
    steps: [
      'Lay the tiles out dry. Determine the axes, the position of the plumbing fixtures, the visible cuts and the door opening. The order is: the walls are laid from the batten on the calculated line, the bottom is cut to the floor, the floor is laid after the walls; for exceptions (shower tray, drain, bath) see the construction. Move the cuts to an inconspicuous place and do not make narrow strips (less than half a tile) in visible places and at the door; more often it is done symmetrically from the axes.',
      'Prepare the base: check that the waterproofing is ready, check the plane, remove the dust. Prime only if the waterproofing and adhesive data sheets directly require it.',
      'Walls: a batten on the calculated line of the first full row. Adhesive with a notched trowel onto the base; add adhesive to the tile if the format is large, the tile is heavy or it is a wet zone (combined application).',
      'Lay the tiles, set the joints according to the format and the tile manufacturer recommendation, check the level of every row. Fit the border (frieze) according to the diagram.',
      'The number of rows per day depends on the adhesive, the size and the weight of the tile and the temperature, do not decide at random.',
      'Floor: choose the layout and the order taking the drain, the falls and the door into account, do not damage the waterproofing.',
      'Joints: walls 2–3 mm, floor 3–5 mm, porcelain stoneware and underfloor heating not less than 3 mm (see the manufacturer recommendation). Do not dilute the adhesive with water after it has set, do not wet the tiles. Tap the tiles (this is only a guide, not a guarantee) and occasionally lift a fresh tile to make sure the adhesive has filled the whole area, especially in the corners and at the drain. Watch the contact of the adhesive with the tile: full coverage is needed, especially in the wet zone and on the floor. On every row check the plane and the joints (level, laser, tile leveling system according to the instructions). If the electric mat was chosen, lay it now according to stage 6.',
      'Remove the excess adhesive at once, leave movement joints where they are needed.'
    ],
    recipes: ['Mix the adhesive strictly according to the label, let it slake (mature), mix again. Pot life according to the data sheet.', 'Adhesive consumption depends on the notch size of the trowel, the format and the application method; the figure "4–6 kg/m²" is only a guide.'],
    checks: ['Plane by the rule within the design tolerance', 'Joints even', 'Full contact of the adhesive with the tile', 'The shade and the calibre of the tiles checked before laying'],
    mistakes: ['Adhesive not over the whole tile area.', 'Joints not kept.', 'No check of the adhesive and waterproofing compatibility.', 'No movement joints.'],
    variants: ['Format larger than 60 cm: combined application and special adhesives.', 'Underfloor heating: adhesive and grout compatible with heating, joint width according to the manufacturer documentation.']
  },
  {
    id: 9, title: 'Grout and silicone', time: '1–2 days', wait: 'until filling the joints and until water according to the data sheet of the adhesive, the grout and the sealant', diagram: 'tile',
    why: 'The joints protect against water and dirt. Movement joints are closed with an elastic material.',
    skip: 'Water will get into the joints, dark spots will appear.',
    safety: ['Ventilate the room when working with sealant and epoxy grout.', 'Epoxy grout: nitrile gloves and glasses are mandatory, do not get it on the skin.'],
    materials: ['Cement grout (water-resistant, for wet zones) or epoxy grout', 'Rubber trowel, sponge, cloth', 'Sanitary silicone, a backer rod if needed', 'Masking tape'],
    steps: [
      'Wait until the adhesive is ready for grouting according to its data sheet. The joint must be dry and dust-free; the temperature for cement grout is usually +5 °C and above, for epoxy grout higher (often +10…+15 °C, see the data sheet). The first 24 hours without water and load, no shower and no strong chemicals earlier than the period in the data sheet (often about a week).',
      'Clean the joints of adhesive and dust to an even depth without damaging the tile edges.',
      'Mix the grout according to the instructions, apply it diagonally, fill the joint tightly.',
      'Remove the excess at the right time: cement and epoxy grout are cleaned differently (epoxy according to the instructions, with special products).',
      'Seal the corners and the joints with the bath, the shower tray and the plumbing fixtures with sanitary silicone (not grout). Make movement and junction joints with the right width and depth, with a backer rod if necessary, and fill them with an elastic sealant according to its data sheet: the sealant works in tension and compression and does not stick to the bottom of the joint.',
      'The bath must be installed and fixed (loaded with water if necessary) before sealing, if its instructions say so.'
    ],
    recipes: ['Epoxy two-component: A:B strictly according to the data sheet, mix at low speed, work in portions according to the pot life.'],
    checks: ['Joints filled to the full depth', 'No voids and no pores', 'The silicone is even and of sufficient width and depth'],
    mistakes: ['Grout in the corner instead of silicone.', 'Washed the joints too early.', 'Did not ventilate.', 'Did not protect the fresh joints and the silicone from water and load until cured.'],
    variants: ['Wet zone: a good water-resistant cement grout is acceptable; epoxy is denser but does not replace waterproofing. Internal corners and the junctions to the bath and the shower tray are still sealed with an elastic material: these joints remain a moving detail.']
  },
  {
    id: 10, title: 'Plumbing fixtures and commissioning', time: '1–2 days', wait: 'water on: when the grout and the sealant are ready (data sheets)', diagram: 'plan',
    why: 'The final assembly: fixtures, mixer taps, electrics. After that the room works.',
    skip: '—',
    safety: ['The electrics are connected by an electrician. Switch on the boiler heating only after the tank is filled with water and the air is released.', 'Check the earthing and the residual current protection.'],
    materials: ['Toilet, washbasin, bath/shower tray, mixer taps, traps', 'Flexible hoses, sealant', 'Boiler, safety group (safety valve and check valve), expansion vessel if needed', 'Sockets and luminaires according to the electrical zones', 'Extract fan with a backdraft damper'],
    steps: [
      'Bath and shower tray: the order depends on the construction (in some systems before the tiles). Check the level, the support, the joint, connect the trap.',
      'Boiler: connect to the pipes according to the manufacturer markings. Safety group (safety valve and check valve) on the cold water inlet according to the diagram in the model data sheet: correct direction, drain the water from the valve to a safe place. A shut-off valve can be fitted BEFORE the safety group to shut off the water for servicing, but there must be no shut-off fittings between the valve and the tank. An expansion vessel is not needed for every system, see the data sheet and the water supply conditions.',
      'First start of the boiler: fill the tank with water, release the air, check for seeps, and only then switch on the heating.',
      'Toilet: floor-standing on anchors, wall-hung on the frame according to its data sheet. Washbasin and mixer taps according to the instructions.',
      'Electrics: sockets, luminaires and switches according to the bathroom electrical zones (DSTU HD 60364-7-701, DBN V.2.5-23:2025), not "just 60 cm". Choose the IP rating by the zone.',
      'Turn on the water and immediately inspect all the connections under working pressure, check again after a couple of hours, then watch for 24 hours: the drains of all fixtures, the traps, the overflows, the sewer. At the slightest leak shut off the water at once.',
      'Check the RCD with the TEST button. Ask the electrician for the test report: insulation resistance, earthing, RCD tripping.',
      'Check the drain by pouring 5–10 l of water: how fast it drains, no smell; check the traps after the first drain. Extract ventilation: for a combined bathroom the norms give about 50 m³/h, choose a fan with a margin from 90 m³/h (check against the DBN and the design, take the duct resistance into account); check the draught with a sheet of paper with a 10–20 mm gap under the door.',
      'Switch on the underfloor heating only after all the layers have fully cured according to the data sheets.'
    ],
    recipes: [],
    checks: ['No seeps in any connection under pressure', 'The RCD trips, the measurements are done by the electrician', 'The fan extracts, there is air supply', 'The boiler is filled, the air released, it heats'],
    mistakes: ['Switched on the heating of an empty boiler.', 'A shut-off valve between the valve and the tank.', 'Sockets in a forbidden electrical zone.', 'Turned on the water without checking.'],
    variants: ['Wall-hung installation: the frame is fitted and checked at stage 2, here it is the bowl and the flush plate.', 'Expansion vessel: if the system needs one, it is fitted according to the manufacturer diagram.', 'Maintenance: leave access to the riser cleanout, a removable fan grille and access to the drain.']
  }
];
