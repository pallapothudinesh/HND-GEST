import { InspectablePart, WorldConfig, WorldId } from '../types/worlds';

export const WORLDS: WorldConfig[] = [
  {
    id: 'automotive',
    name: 'AUTOMOTIVE LAB',
    shortLabel: '02 // AUTO',
    tagline: 'HYPER-AERO SHOWROOM',
    description:
      'Explore a futuristic aerodynamic concept vehicle in a holographic showroom with 360° gesture rotation, component telemetry, and interior cockpit transition.',
    accentColor: '#38bdf8',
    secondaryColor: '#6366f1',
    gridColor: '#2563eb',
  },
  {
    id: 'jet_engine',
    name: 'JET ENGINE LAB',
    shortLabel: '03 // TURBOFAN',
    tagline: 'AEROSPACE PROPULSION',
    description:
      'High-bypass aerospace turbofan jet engine featuring 22 titanium fan blades, axial compressor stages, annular combustor, and axial exploded view.',
    accentColor: '#38bdf8',
    secondaryColor: '#f59e0b',
    gridColor: '#0284c7',
  },
  {
    id: 'satellite',
    name: 'SPACECRAFT LAB',
    shortLabel: '05 // ISS ORBITAL',
    tagline: 'MODULAR ORBITAL SPACE STATION',
    description:
      'Inspect the International Space Station architecture featuring the Integrated Truss Structure, dual-wing Photovoltaic Arrays & iROSA, HRS ammonia radiators, USOS Pressurized Labs, and Russian Orbital Segment.',
    accentColor: '#fbbf24',
    secondaryColor: '#38bdf8',
    gridColor: '#d97706',
  },
];

export const WORLD_PARTS: Record<Exclude<WorldId, 'universe'>, InspectablePart[]> = {
  automotive: [
    {
      id: 'front',
      name: 'Front',
      category: 'AERO SPLITTER & OPTICS',
      description:
        'Active carbon-fiber front splitter paired with razor-thin adaptive laser matrix headlights that channel airflow over the canopy.',
    },
    {
      id: 'rear',
      name: 'Rear',
      category: 'DIFFUSER & ACTIVE WING',
      description:
        'Electronically actuated rear aero wing and Venturi underbody diffuser generating balanced downforce at high velocities.',
    },
    {
      id: 'wheels',
      name: 'Wheels',
      category: 'FORGED AERO RIMS',
      description:
        '21-inch forged magnesium turbine wheels with ceramic brake discs and regenerative energy-capture hubs.',
    },
    {
      id: 'interior',
      name: 'Interior',
      category: 'HOLOGRAPHIC COCKPIT',
      description:
        'Minimalist twin-seat monocoque cabin featuring a yoke steering interface and panoramic wrap-around telemetry glass.',
    },
    {
      id: 'engine',
      name: 'Engine',
      category: 'HYBRID POWERTRAIN',
      description:
        'Mid-mounted tri-motor electric-turbine hybrid unit delivering instant torque vectoring across all four wheels.',
    },
    {
      id: 'body',
      name: 'Body',
      category: 'CARBON MONOCOQUE',
      description:
        'Sculpted unidirectional carbon-nanotube body shell engineered for ultra-low drag coefficient and torsional rigidity.',
    },
  ],
  jet_engine: [
    {
      id: 'intake_nacelle',
      name: 'Intake Nacelle',
      category: 'AERODYNAMIC COWLING',
      description:
        'Composite acoustic inlet cowling with a polished aluminum anti-ice leading-edge lip guiding smooth airflow into the fan.',
    },
    {
      id: 'turbofan_blades',
      name: 'Titanium Fan & Spinner',
      category: 'PRIMARY BYPASS STAGE',
      description:
        '22 wide-chord twisted titanium fan blades driven by the low-pressure shaft to generate the majority of bypass thrust.',
    },
    {
      id: 'axial_compressor',
      name: 'Axial Compressor',
      category: 'MULTI-STAGE PRESSURE',
      description:
        'Successive rotating rotor and stator stages compressing incoming core air before combustion.',
    },
    {
      id: 'core_shaft',
      name: 'Main Drive Shaft',
      category: 'CONCENTRIC ROTOR AXIS',
      description:
        'High-strength titanium alloy shaft transferring torque from the rear turbine stages forward to the fan.',
    },
    {
      id: 'combustion_chamber',
      name: 'Annular Combustor',
      category: 'THERMAL CORE',
      description:
        'Inconel superalloy annular liner mixing compressed air with atomized fuel for continuous high-energy expansion.',
    },
    {
      id: 'turbine_stages',
      name: 'Turbine Stages',
      category: 'ENERGY EXTRACTION',
      description:
        'High- and low-pressure nickel-superalloy turbine disks extracting rotational energy from hot exhaust gases.',
    },
    {
      id: 'exhaust_nozzle',
      name: 'Exhaust Nozzle & Plug',
      category: 'THRUST ACCELERATOR',
      description:
        'Convergent titanium exhaust shroud and central acoustic plug accelerating core gas flow smoothly.',
    },
  ],
  satellite: [
    {
      id: 'truss',
      name: 'Integrated Truss & Canadarm2',
      category: 'BACKBONE & ROBOTICS (S6–P6)',
      description:
        '108-meter open-lattice aluminum truss spine (S6, S5, S3/S4, S1, S0, Z1, P1, P3/P4, P5, P6) with Solar Alpha Rotary Joints (SARJ), Mobile Servicing System (Canadarm2), and AMS-02 particle physics observatory.',
      material: '7075-T6 Aluminum / Titanium',
    },
    {
      id: 'solar_arrays',
      name: 'Photovoltaic Arrays & iROSA',
      category: 'SOLAR POWER GENERATION',
      description:
        'Eight massive double-blanket silicon photovoltaic solar wings cantilevered from P4/P6 and S4/S6, augmented by four pink/violet-tinted Roll-Out Solar Arrays (iROSA) and outboard P6/S6 thermal radiators.',
      material: 'Silicon Cells / Kapton / CFRP',
    },
    {
      id: 'radiators',
      name: 'Thermal HRS Radiators',
      category: 'AMMONIA HEAT REJECTION',
      description:
        'Triple-panel starboard (S1) and port (P1) Heat Rejection Subsystem radiator wings circulating anhydrous ammonia through corrugated white Z-93 ceramic panels to radiate station waste heat.',
      material: 'Z-93 Ceramic / Aluminum Honeycomb',
    },
    {
      id: 'usos_modules',
      name: 'USOS Pressurized Labs & Nodes',
      category: 'HABITATION & SCIENCE SPINE',
      description:
        'United States Orbital Segment pressurized modules including Node 1 (Unity), U.S. Lab (Destiny), Node 2 (Harmony), Node 3 (Tranquility) with 7-window Cupola, ESA Columbus, and JAXA Kibo (JEM + ELM-PS + Exposed Facility).',
      material: '2219 Aluminum-Lithium / Whipple Shield',
    },
    {
      id: 'russian_segment',
      name: 'Russian Orbital Segment (ROS)',
      category: 'PROPULSION & ATTITUDE',
      description:
        'Aft pressurized Russian segment comprising FGB (Zarya), Service Module (Zvezda) with dual solar wings and RCS attitude thrusters, Multipurpose Laboratory Module (Nauka), Prichal node, and MRM-1/MRM-2.',
      material: 'AMG-6 Aluminum / Kapton MLI',
    },
    {
      id: 'docking_adapters',
      name: 'PMA & Docking Adapters',
      category: 'CREW & CARGO INTERFACES',
      description:
        'Pressurized Mating Adapters (PMA-1, PMA-2, PMA-3) and International Docking Adapters (IDA-2, IDA-3) enabling autonomous commercial crew and cargo spacecraft berthing.',
      material: 'Titanium / Al-Li Forgings',
    },
    {
      id: 'airlock_logistics',
      name: 'Quest Airlock, BEAM & ELC',
      category: 'EVA & EXTERNAL LOGISTICS',
      description:
        'Quest Joint Airlock for EVA spacewalks, Bigelow Expandable Activity Module (BEAM), Permanent Multipurpose Module (PMM Leonardo), and ExPRESS Logistics Carriers (ELC 1–4) for orbital spares.',
      material: 'Al-Li / Vectran / Kevlar',
    },
  ],
};
