const PHASES = {
  menstrual: {
    name: "Menstrual Phase",
    defaultDay: 2,
    range: [1, 5],
    biology:
      "Day 1 of bleeding is Day 1 of a new cycle. Because pregnancy did not occur, estrogen and progesterone drop to their lowest levels, signaling the uterus to shed its nutrient-rich lining. Prostaglandins help the uterus contract — which is what causes cramps.",
    meters: {
      est: { pct: 18, label: "Low" },
      pro: { pct: 14, label: "Low" },
      energy: { pct: 32, label: "Lower / Restorative" },
    },
    symptoms: [
      "Uterine cramping, lower back ache, or pelvic heaviness (often strongest on Days 1–2).",
      "Lower physical stamina, fatigue, or wanting quieter evenings.",
      "Digestive shifts (bloating or softer stools — prostaglandins affect nearby gut muscles too).",
      "Relief from pre-period tension once bleeding begins.",
    ],
    support: [
      "Offer practical comfort without making a big deal of it: a heating pad, tea, or handling dinner/chores.",
      "Ask “What sounds good tonight — quiet rest or a distraction?” instead of guessing.",
      "Keep ibuprofen/naproxen and unscented supplies stocked at home.",
      "Take severe pain seriously — if pain routinely stops her day, support seeing a specialist.",
    ],
  },
  follicular: {
    name: "Follicular Phase",
    defaultDay: 9,
    range: [6, 13],
    biology:
      "As bleeding ends, the brain releases FSH (follicle-stimulating hormone) to mature follicles in the ovaries. Estrogen rises steadily, rebuilding the uterine lining and boosting neurotransmitters tied to focus, optimism, and physical recovery.",
    meters: {
      est: { pct: 72, label: "Rising steadily" },
      pro: { pct: 18, label: "Low" },
      energy: { pct: 80, label: "Rising / High" },
    },
    symptoms: [
      "Noticeable lift in energy, mental clarity, and motivation.",
      "Improved workout recovery and higher pain tolerance.",
      "Often more social, outward-focused, and open to new plans.",
    ],
    support: [
      "Great window for active dates, hikes, travel, or tackling bigger shared projects.",
      "Notice the rhythm without stereotyping — every month and every woman varies.",
      "Use calm, high-energy moments to ask what kind of support she actually appreciates during tougher days.",
    ],
  },
  ovulation: {
    name: "Ovulation",
    defaultDay: 14,
    range: [14, 16],
    biology:
      "Estrogen peaks and triggers a sharp surge in luteinizing hormone (LH), releasing a mature egg from the ovary. The egg survives about 12–24 hours, though sperm can live up to 5 days — making the ~6-day fertile window centered here.",
    meters: {
      est: { pct: 95, label: "Peak" },
      pro: { pct: 32, label: "Starting to rise" },
      energy: { pct: 90, label: "Peak" },
    },
    symptoms: [
      "Peak energy, confidence, and often higher libido.",
      "Some women feel a brief, one-sided lower abdominal twinge called mittelschmerz (ovulation pain).",
      "Subtle increase in body temperature right after ovulation.",
    ],
    support: [
      "Understand fertility basics — pregnancy can only happen during the fertile window around ovulation, which shifts if cycles are irregular.",
      "Share responsibility for contraception or family planning conversations openly.",
    ],
  },
  luteal: {
    name: "Luteal Phase",
    defaultDay: 23,
    range: [17, 28],
    biology:
      "After ovulation, the empty follicle produces progesterone to stabilize the uterine lining. Metabolism and core body temperature rise slightly. In the final days before a period, if no pregnancy occurs, both estrogen and progesterone drop rapidly.",
    meters: {
      est: { pct: 48, label: "Moderate, then drops" },
      pro: { pct: 86, label: "High, then drops" },
      energy: { pct: 45, label: "Winding down" },
    },
    symptoms: [
      "Increased appetite or cravings (basal metabolic rate genuinely ticks up in the luteal phase).",
      "Breast tenderness, fluid retention, bloating, or warmer sleep.",
      "In the final week: lower stress buffer, sharper sensitivity, or PMS/PMDD symptoms as hormones fall.",
    ],
    support: [
      "Never say “Are you on your period?” during a disagreement — address the actual issue with respect.",
      "Build in breathing room: protect sleep, keep nourishing snacks around, and lower unnecessary friction.",
      "If severe mood drops hit every month like clockwork, learn about PMDD together — it is real and treatable.",
    ],
  },
};

const ROLES = {
  partner: [
    {
      title: "Learn her preferences once, on a normal day",
      body: "Ask casually when she’s feeling fine: “Do you prefer space, cuddles, or practical help when cramps hit? Which brand do you use?” Knowing ahead of time removes guesswork.",
    },
    {
      title: "Never weaponize the cycle",
      body: "Blaming frustration or valid boundaries on “that time of the month” is the fastest way to break trust. Hormones can lower stress tolerance, but the underlying concern is still real.",
    },
    {
      title: "Normalize the everyday stuff",
      body: "Buy pads or tampons without acting like it’s a covert mission. Wash a stained sheet in cold water without making it embarrassing. Small moments of calm build deep safety.",
    },
  ],
  father: [
    {
      title: "Talk before the first period — not after",
      body: "Many girls start between ages 9 and 13. Casual, matter-of-fact conversations early on prevent the panic of thinking something is wrong when it happens.",
    },
    {
      title: "Don’t outsource everything to mom",
      body: "When dads can talk calmly about periods, buy supplies, and keep an emergency pouch in the car, daughters learn their body is nothing to hide from men.",
    },
    {
      title: "Educate sons too",
      body: "Boys who learn basic biology at home grow into teenagers who don’t mock classmates and adults who become thoughtful partners and leaders.",
    },
  ],
  friend: [
    {
      title: "Make your place guest-ready",
      body: "A small lined bathroom trash can with a lid is the #1 sign a home is considerate of female guests. Toss a few unscented pads under the sink too.",
    },
    {
      title: "Back up a discreet heads-up",
      body: "If you notice a leak on a friend’s clothes, tell her quietly and offer a jacket or sweater — zero drama, zero jokes.",
    },
    {
      title: "Shut down cheap period jokes",
      body: "You don’t need a lecture — a simple “come on, man” shifts the room and shows other guys that stigma is outdated.",
    },
  ],
  manager: [
    {
      title: "Stock office restrooms",
      body: "Free pads and tampons in workplace restrooms cost pennies per employee — just like toilet paper and soap, they are basic infrastructure.",
    },
    {
      title: "Respect flexible sick/WFH requests",
      body: "Nobody should have to explain pelvic pain or heavy bleeding to take a sick day or work remotely. Trust your team when they say they’re unwell.",
    },
    {
      title: "Don’t assume — accommodate",
      body: "Menstrual conditions like endometriosis and perimenopause are real health factors. Quietly supporting flexible schedules improves retention and performance.",
    },
  ],
};

const QA_ITEMS = [
  {
    cat: "biology",
    q: "How much blood is actually lost during a period?",
    a: "Most women lose about 30 to 80 mL total across the entire period — roughly 2 to 5 tablespoons. It often looks like more because it’s mixed with cervical mucus and uterine lining tissue. Losing significantly more (soaking a pad/tampon every hour for 2+ hours) is considered heavy bleeding and worth a medical check.",
  },
  {
    cat: "biology",
    q: "Why do cramps happen, and how painful can they be?",
    a: "During menstruation, the body releases hormone-like chemicals called prostaglandins that make the uterus contract to shed its lining. Higher prostaglandin levels cause stronger contractions that briefly restrict blood flow to the muscle — similar to a charley horse. Mild cramps are common, but debilitating pain that stops daily life is a red flag for conditions like endometriosis.",
  },
  {
    cat: "biology",
    q: "Why is a cycle not always 28 days?",
    a: "28 days is just a textbook average. A healthy adult cycle can range anywhere from 21 to 35 days (and up to 45 days in teens). Stress, travel, illness, sleep changes, intense training, and conditions like PCOS can also shift ovulation and delay a period.",
  },
  {
    cat: "products",
    q: "What’s the difference between pads, tampons, cups, and discs?",
    a: "Pads stick to underwear externally. Tampons are worn inside the vagina to absorb flow and should be changed every 4–8 hours. Menstrual cups and discs are reusable silicone devices worn internally that collect flow for up to 12 hours. Everyone has a personal preference based on comfort, flow, and activity.",
  },
  {
    cat: "products",
    q: "Why shouldn’t tampons or pads be flushed down the toilet?",
    a: "They are designed to absorb liquid and expand, not dissolve like toilet paper — flushing them clogs plumbing and damages sewer systems. That’s why having a small lined trash can with a lid in every bathroom is so important.",
  },
  {
    cat: "products",
    q: "What should I buy if she asks me to grab supplies at the store?",
    a: "Ask her for a quick text or photo of the box — brand, absorbency (Light, Regular, Super), and whether she wants pads with wings or tampons with plastic/cardboard applicators. Always default to unscented, as fragrances can cause irritation.",
  },
  {
    cat: "relationships",
    q: "Is it okay to have sex during a period?",
    a: "Medically, yes — if both partners are comfortable with it. Some women experience higher arousal or cramp relief from orgasms during their period; others feel too tender or tired. Just put down a dark towel, communicate openly, and remember that pregnancy and STIs are still possible.",
  },
  {
    cat: "relationships",
    q: "How do I help without sounding patronizing or awkward?",
    a: "Keep it matter-of-fact. Instead of walking on eggshells or blaming everything on hormones, ask simple practical questions like “Do you want a heating pad or anything from the store?” Treat it like any other physical discomfort.",
  },
  {
    cat: "relationships",
    q: "What’s the best way to get period blood out of sheets or clothes?",
    a: "Always use cold water first — hot water sets blood proteins into the fabric. Rinse from the back of the stain with cold water, dab with mild soap or hydrogen peroxide, and wash cold.",
  },
  {
    cat: "health",
    q: "Can you get pregnant on your period?",
    a: "It’s less likely, but still possible — especially for people with shorter cycles. Sperm can survive up to 5 days inside the reproductive tract, so sex late in a period can overlap with early ovulation.",
  },
  {
    cat: "health",
    q: "What is the difference between PMS and PMDD?",
    a: "PMS (Premenstrual Syndrome) involves mild-to-moderate physical and mood symptoms in the week before a period. PMDD (Premenstrual Dysphoric Disorder) is a severe, clinically recognized medical condition affecting roughly 3–8% of menstruating women, causing intense depression, anxiety, or emotional pain that disrupts work and relationships before lifting once bleeding begins.",
  },
  {
    cat: "biology",
    q: "Do women’s periods really sync up when they live together?",
    a: "Despite the popular belief, large scientific studies haven’t found evidence of true biological syncing. Because cycles vary in length (say, 26 days vs. 31 days), two people’s periods naturally drift in and out of overlap mathematically — like two turn signals flashing at slightly different speeds.",
  },
];

// Mobile nav
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Cycle Explorer
const phaseTabs = document.querySelectorAll(".phase-tab");
const daySlider = document.getElementById("daySlider");
const dayBadge = document.getElementById("dayBadge");
const phaseNamePill = document.getElementById("phaseNamePill");
const dayMarkerLine = document.getElementById("dayMarkerLine");
const dayMarkerDot = document.getElementById("dayMarkerDot");

function getPhaseForDay(day) {
  if (day <= 5) return "menstrual";
  if (day <= 13) return "follicular";
  if (day <= 16) return "ovulation";
  return "luteal";
}

function renderPhase(phaseKey, day) {
  const p = PHASES[phaseKey];
  dayBadge.textContent = `Day ${day} of 28`;
  phaseNamePill.textContent = p.name;

  // Position SVG marker across 840px width
  const x = Math.round(((day - 1) / 27) * 810 + 15);
  dayMarkerLine.setAttribute("x1", x);
  dayMarkerLine.setAttribute("x2", x);
  dayMarkerDot.setAttribute("cx", x);

  document.getElementById("phaseBiology").textContent = p.biology;
  document.getElementById("meterEst").style.width = `${p.meters.est.pct}%`;
  document.getElementById("meterEstLabel").textContent = p.meters.est.label;
  document.getElementById("meterPro").style.width = `${p.meters.pro.pct}%`;
  document.getElementById("meterProLabel").textContent = p.meters.pro.label;
  document.getElementById("meterEnergy").style.width = `${p.meters.energy.pct}%`;
  document.getElementById("meterEnergyLabel").textContent = p.meters.energy.label;

  document.getElementById("phaseSymptoms").innerHTML = p.symptoms
    .map((s) => `<li>${s}</li>`)
    .join("");
  document.getElementById("phaseSupport").innerHTML = p.support
    .map((s) => `<li>${s}</li>`)
    .join("");

  phaseTabs.forEach((tab) => {
    const active = tab.dataset.phase === phaseKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

phaseTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.phase;
    const d = PHASES[key].defaultDay;
    daySlider.value = d;
    renderPhase(key, d);
  });
});

daySlider.addEventListener("input", () => {
  const day = Number(daySlider.value);
  renderPhase(getPhaseForDay(day), day);
});

renderPhase("menstrual", 2);

// Role Playbook Tabs
const roleTabs = document.querySelectorAll(".role-tab");
const rolePanel = document.getElementById("rolePanel");

function renderRole(roleKey) {
  const items = ROLES[roleKey];
  rolePanel.innerHTML = `<div class="role-grid">${items
    .map(
      (item) => `
      <div class="role-item">
        <h4>${item.title}</h4>
        <p>${item.body}</p>
      </div>`
    )
    .join("")}</div>`;

  roleTabs.forEach((tab) => {
    const active = tab.dataset.role === roleKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

roleTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderRole(tab.dataset.role));
});

renderRole("partner");

// Q&A Search + Filter + Accordion
const qaList = document.getElementById("qaList");
const qaSearch = document.getElementById("qaSearch");
const qaEmpty = document.getElementById("qaEmpty");
const filterChips = document.querySelectorAll(".filter-chip");
let activeCat = "all";

function renderQA() {
  const query = qaSearch.value.trim().toLowerCase();
  const filtered = QA_ITEMS.filter((item) => {
    const matchesCat = activeCat === "all" || item.cat === activeCat;
    const matchesQuery =
      !query ||
      item.q.toLowerCase().includes(query) ||
      item.a.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  qaEmpty.hidden = filtered.length > 0;
  qaList.innerHTML = filtered
    .map(
      (item, idx) => `
      <div class="qa-item${idx === 0 && !query ? " open" : ""}">
        <button class="qa-trigger" aria-expanded="${idx === 0 && !query ? "true" : "false"}">
          <span>${item.q}</span>
          <span class="qa-icon" aria-hidden="true">+</span>
        </button>
        <div class="qa-answer">${item.a}</div>
      </div>`
    )
    .join("");

  qaList.querySelectorAll(".qa-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".qa-item");
      const isOpen = parent.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeCat = chip.dataset.cat;
    filterChips.forEach((c) => c.classList.toggle("active", c === chip));
    renderQA();
  });
});

qaSearch.addEventListener("input", renderQA);
renderQA();
