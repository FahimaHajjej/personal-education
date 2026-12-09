const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/85f97b60-3fec-430a-ade0-2fb8d8127af5_0f8763c4-c104-42b0-b059-a851407d7a2f/pptx/scripts/apply_theme.js");

const OUT = "/home/user/personal-education/presentation/AI_Simulations_Physics_Math_Workshop.pptx";
const VID = "/home/user/personal-education/simulations/videos/";
const PHYS_URL = "https://claude.ai/artifact/Nc1rtvF8CyvFHtNF6jdKwh";
const MATH_URL = "https://claude.ai/artifact/31EAPBXri3gwQm8paPgRUs";

const THEME = {
  name: "Simulation Lab",
  headFontFace: "Arial",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "0B1F33", lt1: "FFFFFF", dk2: "3D5266", lt2: "F1F5F9",
    accent1: "F05A28", accent2: "6B3CE0", accent3: "16B8A6", accent4: "8BD450",
    accent5: "1F4FD1", accent6: "D12F6B", hlink: "1F4FD1", folHlink: "6B3CE0",
  },
};
const H = THEME.colors;

async function icon(name, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(fa[name], { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
const img64 = (p) => "image/png;base64," + fs.readFileSync(p).toString("base64");

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
  pres.title = "AI-Powered Interactive Simulations in Physics and Mathematics";
  pres.subject = "Faculty workshop: building educational simulations with Claude";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // ---------- Layouts ----------
  pres.defineSlideMaster({
    title: "DARK_TITLE",
    background: { color: C.text1 },
    objects: [
      { placeholder: { options: { name: "kicker", type: "body", x: 0.7, y: 1.55, w: 6.6, h: 0.45, fontSize: 16, bold: true, color: C.accent4, charSpacing: 2, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.7, y: 2.05, w: 6.6, h: 2.3, fontSize: 42, bold: true, color: C.background1, valign: "top", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 4.5, w: 6.4, h: 1.2, fontSize: 20, color: C.accent3, valign: "top", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.background1 },
    margin: [0.4, 0.6, 0.6, 0.6],
    objects: [
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.6, y: 0.35, w: 12.1, h: 0.85, fontSize: 34, bold: true, color: C.text1, valign: "middle", margin: 0 }, text: "" } },
      { text: { text: "AI simulations in physics & mathematics", options: { x: 0.6, y: 7.0, w: 6, h: 0.3, fontSize: 10, color: C.text2, margin: 0 } } },
    ],
    slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.text2, align: "right" },
  });
  pres.defineSlideMaster({
    title: "DIVIDER",
    background: { color: C.text1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", align: "left", x: 0.7, y: 2.6, w: 11.9, h: 1.2, fontSize: 44, bold: true, color: C.background1, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 3.95, w: 11.0, h: 1.0, fontSize: 20, color: C.accent3, valign: "top", margin: 0 }, text: "" } },
    ],
  });

  // ---------- helpers ----------
  const content = (title, section) => {
    const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
    s.addText(title, { placeholder: "title" });
    return s;
  };
  const circleIcon = async (s, name, x, y, d, fill, fg = "FFFFFF") => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: "icon circle" });
    s.addImage({ data: await icon(name, fg), x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5, altText: name });
  };
  const shadow = () => ({ type: "outer", color: "0B1F33", opacity: 0.18, blur: 8, offset: 3, angle: 90 });
  const linkButton = (s, label, url, x, y, w, fill) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.6, rectRadius: 0.1, fill: { color: fill }, line: { color: fill }, objectName: "link button",
      hyperlink: { url, tooltip: url } });
    s.addText([{ text: label, options: { hyperlink: { url, tooltip: url }, color: C.background1, bold: true } }],
      { x, y, w, h: 0.6, fontSize: 16, align: "center", valign: "middle", margin: 0, isTextBox: true });
  };

  // ================= 1. Title =================
  pres.addSection({ title: "Why AI" });
  {
    const s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: "Why AI" });
    s.addText("FACULTY WORKSHOP · HANDS-ON · 30 MIN", { placeholder: "kicker" });
    s.addText("AI-Powered Interactive Simulations in Physics & Mathematics", { placeholder: "title" });
    s.addText("Build a subject-specific simulation with Claude, from one well-structured prompt", { placeholder: "body" });
    s.addImage({ path: "phys.png", x: 7.55, y: 0.85, w: 5.2, h: 3.09, shadow: shadow(), altText: "Screenshot of the projectile motion simulation built with Claude" });
    s.addImage({ path: "math.png", x: 8.35, y: 3.6, w: 4.4, h: 2.61, shadow: shadow(), altText: "Screenshot of the quadratic explorer simulation built with Claude" });
    s.addText("Both simulations on this slide were built by Claude from the workshop prompt", { x: 7.55, y: 6.45, w: 5.2, h: 0.4, fontSize: 12, italic: true, color: C.background2, align: "right", margin: 0, isTextBox: true });
    s.addNotes("Welcome. Today we will see why AI-built simulations matter for physics and maths teaching, then apply one structured prompt to build two working simulations with Claude: projectile motion and quadratic functions.");
  }

  // ================= 2. Why AI =================
  {
    const s = content("Why AI belongs in physics and math teaching", "Why AI");
    const cards = [
      ["FaEye", C.accent1, H.accent1, "Make the abstract visible", "Equations become live graphs and animations that students can manipulate and question."],
      ["FaFlask", C.accent3, H.accent3, "Learn by experiment", "Change one variable, see the effect instantly: predict, test, then explain."],
      ["FaComments", C.accent2, H.accent2, "No coding barrier", "Describe the simulation in plain language; Claude writes the working interactive app."],
      ["FaClock", C.accent5, H.accent5, "Faster, personalised practice", "Build a tool for any topic in minutes and adapt it to your own course and students."],
    ];
    for (let i = 0; i < 4; i++) {
      const [ic, , hex, head, body] = cards[i];
      const x = i % 2 ? 6.85 : 0.6, y = i < 2 ? 1.6 : 4.25;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.88, h: 2.35, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: "card " + head });
      await circleIcon(s, ic, x + 0.35, y + 0.4, 0.85, hex);
      s.addText(head, { x: x + 1.45, y: y + 0.38, w: 4.2, h: 0.5, fontSize: 21, bold: true, color: C.text1, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
      s.addText(body, { x: x + 1.45, y: y + 0.95, w: 4.2, h: 1.15, fontSize: 16, color: C.text2, valign: "top", margin: 0, isTextBox: true });
    }
    s.addNotes("Four reasons: visualisation of abstract ideas, inquiry-based learning, no coding needed, and speed and personalisation for instructors.");
  }

  // ================= 3. Static vs interactive =================
  {
    const s = content("From static pages to interactive experiments", "Why AI");
    const cols = [
      { x: 0.6, fill: C.background2, ink: C.text1, sub: C.text2, ic: "FaBook", icHex: H.dk2, head: "Traditional teaching",
        items: ["Static diagrams in a textbook", "One worked example per concept", "Students read about cause and effect", "Feedback arrives after the test"] },
      { x: 6.95, fill: C.text1, ink: C.background1, sub: C.background2, ic: "FaSlidersH", icHex: H.accent4, head: "AI-built simulation",
        items: ["Live sliders and instant graphs", "Unlimited “what if” experiments", "Students watch cause and effect happen", "A plain-language explanation after every run"] },
    ];
    for (const c of cols) {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: c.x, y: 1.55, w: 5.78, h: 5.05, rectRadius: 0.12, fill: { color: c.fill }, line: { color: c.fill }, objectName: "column " + c.head });
      s.addImage({ data: await icon(c.ic, c.icHex), x: c.x + 0.45, y: 1.95, w: 0.6, h: 0.6, altText: c.head });
      s.addText(c.head, { x: c.x + 1.25, y: 1.95, w: 4.2, h: 0.6, fontSize: 24, bold: true, color: c.ink, fontFace: THEME.headFontFace, valign: "middle", margin: 0, isTextBox: true });
      s.addText(c.items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < c.items.length - 1 } })),
        { x: c.x + 0.45, y: 2.9, w: 4.9, h: 3.3, fontSize: 18, color: c.ink, paraSpaceAfter: 14, valign: "top", margin: 0, isTextBox: true });
    }
    s.addNotes("Contrast the passive textbook experience with an interactive simulation where students run their own experiments.");
  }

  // ================= 4. What could you build =================
  {
    const s = content("What could you build?", "Why AI");
    const rows = [
      ["Physics", "Explore projectile motion by changing angle, speed and gravity"],
      ["Mathematics", "Change function parameters and observe how the graph responds"],
      ["Electrical engineering", "Change voltage and resistance and observe current using Ohm’s law"],
      ["Quantum computing", "Apply quantum gates and observe qubit probabilities"],
      ["Chemistry", "Change concentration or temperature and explore reaction rates"],
      ["Biology", "Adjust environmental factors and observe a simplified population model"],
      ["Economics / business", "Change price and demand assumptions and observe revenue or profit"],
      ["Education / social sciences", "Explore how selected factors affect a simple scenario or model"],
    ];
    const head = [
      { text: "Subject area", options: { bold: true, color: C.background1, fill: { color: C.text1 } } },
      { text: "Possible simulation idea", options: { bold: true, color: C.background1, fill: { color: C.text1 } } },
    ];
    const body = rows.map((r, i) => {
      const hi = i < 2;
      const fill = { color: i === 0 ? C.accent1 : i === 1 ? C.accent2 : (i % 2 ? C.background1 : C.background2) };
      const color = hi ? C.background1 : C.text1;
      return [{ text: r[0], options: { bold: true, color, fill } }, { text: r[1], options: { color, fill } }];
    });
    s.addTable([head, ...body], { x: 0.6, y: 1.5, w: 12.1, colW: [3.4, 8.7], rowH: 0.5, fontSize: 16, fontFace: THEME.bodyFontFace, valign: "middle", margin: [0, 0.15, 0, 0.15], border: { type: "solid", pt: 0.5, color: "D6DEE6" } });
    s.addText("Today’s two worked examples are highlighted: physics in orange and mathematics in violet", { x: 0.6, y: 6.2, w: 12.1, h: 0.4, fontSize: 14, italic: true, color: C.text2, margin: 0, isTextBox: true });
  }

  // ================= 5. Workflow =================
  pres.addSection({ title: "The method" });
  {
    const s = content("The workshop workflow: four steps with Claude", "The method");
    const steps = [
      ["FaBullseye", "Define", "Choose one learning goal, the variables students change and what they observe."],
      ["FaPen", "Prompt", "Copy the prompt template and replace every bracket with your own topic."],
      ["FaRobot", "Build with Claude", "Paste the prompt at claude.ai. Claude writes the app and shows a live preview you can share."],
      ["FaCheckDouble", "Validate", "Test every control and check outputs against a textbook result."],
    ];
    for (let i = 0; i < 4; i++) {
      const x = 0.6 + i * 3.15, last = i === 3;
      const fill = last ? C.accent4 : C.text1, ink = last ? C.text1 : C.background1;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.75, w: 2.75, h: 3.55, rectRadius: 0.14, fill: { color: fill }, line: { color: fill }, shadow: shadow(), objectName: "step " + (i + 1) });
      s.addImage({ data: await icon(steps[i][0], last ? H.dk1 : H.accent4), x: x + 0.3, y: 2.1, w: 0.6, h: 0.6, altText: steps[i][1] });
      s.addText(String(i + 1), { x: x + 1.85, y: 2.0, w: 0.6, h: 0.75, fontSize: 40, bold: true, color: ink, align: "right", margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
      s.addText(steps[i][1], { x: x + 0.3, y: 2.95, w: 2.3, h: 0.75, valign: "top", fontSize: 21, bold: true, color: ink, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
      s.addText(steps[i][2], { x: x + 0.3, y: 3.75, w: 2.25, h: 1.45, fontSize: 15, color: ink, valign: "top", margin: 0, isTextBox: true });
      if (!last) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + 2.82, y: 3.35, w: 0.26, h: 0.35, fill: { color: C.accent3 }, line: { color: C.accent3 }, objectName: "arrow" });
    }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 5.65, w: 12.1, h: 0.95, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: "tip" });
    await circleIcon(s, "FaLightbulb", 0.85, 5.8, 0.65, H.accent3);
    s.addText([{ text: "Iterate in the same chat: ", options: { bold: true } }, { text: "“The Reset button doesn’t clear the trails. Please fix it and test again.” Ask for one change at a time." }],
      { x: 1.7, y: 5.65, w: 10.8, h: 0.95, fontSize: 16, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    s.addNotes("Step 3 is where we use Claude: open claude.ai, paste the completed prompt, and Claude produces the simulation as an interactive artifact that runs in the browser and can be shared with a link.");
  }

  // ================= 6. Step 1 learning goal =================
  {
    const s = content("Step 1: define your learning goal before you prompt", "The method");
    const H1 = (t, f) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: f } } });
    const rows = [
      ["Subject / course", "Physics 101: classical mechanics", "Calculus I / pre-calculus"],
      ["Topic or concept", "Projectile motion, with and without drag", "Quadratic functions f(x) = a(x − h)² + k"],
      ["Students should understand", "How angle, speed, gravity and drag set range and height", "How a, h, k transform the graph; link to roots and slope"],
      ["Variables they change", "Angle, speed, height, gravity preset, drag", "a, h, k and a tangent point x₀"],
      ["They observe or compare", "Trajectory, range, height, flight time, range-vs-angle chart", "Vertex, roots, discriminant, standard form, tangent slope"],
    ];
    const tbl = [[H1("Fill in this field", C.text1), H1("Physics example", C.accent1), H1("Mathematics example", C.accent2)],
      ...rows.map((r, i) => r.map((t, j) => ({ text: t, options: { bold: j === 0, color: C.text1, fill: { color: i % 2 ? C.background1 : C.background2 } } })))];
    s.addTable(tbl, { x: 0.6, y: 1.55, w: 12.1, colW: [3.0, 4.55, 4.55], rowH: [0.55, 0.85, 0.85, 0.85, 0.85, 0.85], fontSize: 15, valign: "middle", margin: [0, 0.15, 0, 0.15], border: { type: "solid", pt: 0.5, color: "D6DEE6" } });
  }

  // ================= 7. Prompt template =================
  {
    const s = content("Step 2: the prompt template", "The method");
    const t = (text, o = {}) => ({ text, options: { color: "E6EDF5", ...o } });
    const b = (text) => ({ text, options: { color: H.accent4, bold: true } });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.5, w: 7.7, h: 5.15, rectRadius: 0.12, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: "prompt box" });
    s.addText([
      t("Build a working browser-based interactive educational simulation for university students.", { breakLine: true }),
      t(" ", { breakLine: true }),
      t("Subject/course: "), b("[INSERT YOUR SUBJECT]"), t("", { breakLine: true }),
      t("Topic: "), b("[INSERT THE CONCEPT]"), t("", { breakLine: true }),
      t("Learning goal: "), b("[WHAT STUDENTS SHOULD UNDERSTAND OR PRACTISE]"), t("", { breakLine: true }),
      t("Variables students can change: "), b("[LIST SLIDERS, BUTTONS OR INPUTS]"), t("", { breakLine: true }),
      t("Results students should observe: "), b("[LIST OUTPUTS, GRAPHS, DIAGRAMS OR CALCULATIONS]"), t("", { breakLine: true }),
      t(" ", { breakLine: true }),
      t("Requirements: 1–11 (next slide)", { breakLine: true }),
      t(" ", { breakLine: true }),
      t("Start with a simple working version, then improve it. This is an educational model, so clearly explain where it simplifies reality."),
    ], { x: 0.95, y: 1.8, w: 7.0, h: 4.6, fontSize: 16, fontFace: "Courier New", valign: "top", margin: 0, isTextBox: true });
    const tips = [
      ["FaHighlighter", "Replace every bracket", "Be specific: name each slider, its range and its units."],
      ["FaChartLine", "Name the outputs", "Say which graphs, values or animations should update."],
      ["FaClipboardCheck", "Keep the requirements", "They stop the AI from producing a static mock-up."],
    ];
    for (let i = 0; i < 3; i++) {
      const y = 1.55 + i * 1.72;
      await circleIcon(s, tips[i][0], 8.7, y, 0.7, H.accent3);
      s.addText(tips[i][1], { x: 9.6, y, w: 3.1, h: 0.45, fontSize: 19, bold: true, color: C.text1, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
      s.addText(tips[i][2], { x: 9.6, y: y + 0.5, w: 3.1, h: 0.95, fontSize: 15, color: C.text2, valign: "top", margin: 0, isTextBox: true });
    }
  }

  // ================= 8. Requirements =================
  {
    const s = content("The 11 requirements every prompt keeps", "The method");
    const req = [
      "Clear, accessible interface with a short concept explanation",
      "Working controls that update results immediately",
      "Results as values, charts, diagrams or animations",
      "Reset and Run/Experiment buttons",
      "2–3 prediction questions before students experiment",
      "A plain-language explanation after each experiment",
      "Valid equations and assumptions: do not invent facts",
      "A “Model assumptions and limitations” section",
      "Every control functional, no static mock-up",
      "Free browser libraries only: no paid APIs or accounts",
      "Test the main controls and calculations, then fix failures",
    ];
    for (let i = 0; i < req.length; i++) {
      const col = i < 6 ? 0 : 1, row = i < 6 ? i : i - 6;
      const x = col ? 6.95 : 0.6, y = 1.55 + row * 0.82;
      const fill = i === 6 || i === 10 ? C.accent1 : C.text1;
      s.addShape(pres.shapes.OVAL, { x, y: y + 0.06, w: 0.55, h: 0.55, fill: { color: fill }, line: { color: fill }, objectName: "number " + (i + 1) });
      s.addText(String(i + 1), { x, y: y + 0.06, w: 0.55, h: 0.55, fontSize: 15, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true });
      s.addText(req[i], { x: x + 0.75, y, w: 5.0, h: 0.68, fontSize: 16, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.95, y: 1.55 + 5 * 0.82, w: 5.75, h: 0.9, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: "note" });
    s.addText([{ text: "Orange = the two that protect scientific accuracy.", options: { bold: true } }, { text: " Never drop them." }],
      { x: 7.15, y: 1.55 + 5 * 0.82, w: 5.4, h: 0.9, fontSize: 15, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
  }

  // ================= 9. Divider =================
  pres.addSection({ title: "Physics example" });
  {
    const s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: "Physics example" });
    s.addText("Applying the prompt with Claude", { placeholder: "title" });
    s.addText("Two worked examples built from the same template: a physics simulation and a math simulation. Each shows the prompt, the result and a demo video.", { placeholder: "body" });
    await circleIcon(s, "FaAtom", 0.7, 1.3, 1.0, H.accent1);
    await circleIcon(s, "FaSquareRootAlt", 1.9, 1.3, 1.0, H.accent2);
  }

  // ---------- prompt slide helper ----------
  const promptSlide = async (title, section, accentHex, fields, extras, notes) => {
    const s = content(title, section);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.5, w: 7.9, h: 5.15, rectRadius: 0.12, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: "prompt box" });
    const runs = [{ text: "Build a working browser-based interactive educational simulation for university students.", options: { color: "E6EDF5", breakLine: true, paraSpaceAfter: 6 } }];
    fields.forEach(([k, v], i) => {
      runs.push({ text: k + ": ", options: { bold: true, color: accentHex } });
      runs.push({ text: v, options: { color: "E6EDF5", breakLine: i < fields.length - 1, paraSpaceAfter: 8 } });
    });
    s.addText(runs, { x: 0.9, y: 1.75, w: 7.3, h: 4.7, fontSize: 16, valign: "top", margin: 0, isTextBox: true });
    s.addText("Add to the template’s requirements", { x: 8.9, y: 1.5, w: 3.8, h: 0.85, valign: "top", fontSize: 19, bold: true, color: C.text1, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
    s.addText(extras.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < extras.length - 1 } })),
      { x: 8.9, y: 2.45, w: 3.8, h: 4.15, fontSize: 15, color: C.text1, paraSpaceAfter: 10, valign: "top", margin: 0, isTextBox: true });
    s.addNotes(notes);
    return s;
  };

  const physFields = [
    ["Subject/course", "Physics 101: classical mechanics"],
    ["Topic", "Projectile motion with and without air resistance"],
    ["Learning goal", "Students understand how launch angle, initial speed, gravity and air drag affect range, maximum height and time of flight, and why 45° gives maximum range only without drag"],
    ["Variables students can change", "Sliders for launch angle (0–90°), initial speed (1–50 m/s), launch height (0–20 m); gravity presets (Moon 1.62, Mars 3.71, Earth 9.81, Jupiter 24.79 m/s²); a toggle for linear air resistance with a drag-coefficient slider"],
    ["Results students should observe", "Animated trajectory with trails of previous launches; live range, maximum height and time of flight; velocity components; a chart of range vs. launch angle"],
  ];
  const physPrompt = "Build a working browser-based interactive educational simulation for university students.\n" +
    physFields.map(([k, v]) => `${k}: ${v}.`).join("\n") +
    "\n\nRequirements:\n1. Create a clear, accessible interface with a short explanation of the concept.\n2. Add working controls so students can change variables and immediately see results.\n3. Show results using appropriate values, charts, diagrams or animations.\n4. Include Reset, Launch and Clear Trails buttons.\n5. Add 2–3 prediction questions (Which angle gives maximum range? What changes on the Moon? How does drag shift the best angle?).\n6. Explain the result in plain language after each launch.\n7. Use valid equations: x = v0·cosθ·t, y = h + v0·sinθ·t − ½gt²; with drag use numerical integration (RK4). Do not invent facts.\n8. Add a “Model assumptions and limitations” section (point mass, flat ground, constant g, no wind, no spin).\n9. Make all controls functional; do not create a static mock-up.\n10. Use free, browser-based code and libraries only. No paid APIs, accounts or databases.\n11. Test the main controls and calculations (v0 = 20 m/s, θ = 45°, h = 0, g = 9.81 → range ≈ 40.8 m). If anything fails, fix it.\nStart with a simple working version, then improve it. This is an educational model, so clearly explain where it simplifies reality.";

  // ================= 10. Physics prompt =================
  await promptSlide("Physics prompt: projectile motion", "Physics example", H.accent1, physFields, [
    "Equations: x = v₀cosθ·t, y = h + v₀sinθ·t − ½gt²",
    "With drag: numerical integration (RK4)",
    "Buttons: Reset, Launch, Clear trails",
    "Predictions: best angle? on the Moon? with drag?",
    "Test: 20 m/s at 45° on Earth → 40.8 m",
  ], "Full prompt pasted into Claude:\n\n" + physPrompt);

  // ---------- result slide helper ----------
  const resultSlide = async (title, section, shot, accent, accentHex, built, statBig, statLabel, url, notes) => {
    const s = content(title, section);
    s.addImage({ path: shot, x: 0.6, y: 1.5, w: 7.9, h: 4.69, shadow: shadow(), altText: title });
    s.addText("What Claude built", { x: 8.9, y: 1.5, w: 3.8, h: 0.5, fontSize: 19, bold: true, color: C.text1, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
    s.addText(built.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < built.length - 1 } })),
      { x: 8.9, y: 2.05, w: 3.8, h: 2.0, fontSize: 15, color: C.text1, paraSpaceAfter: 6, valign: "top", margin: 0, isTextBox: true });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.9, y: 4.2, w: 3.8, h: 1.55, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: "validation" });
    s.addText(statBig, { x: 9.1, y: 4.3, w: 3.4, h: 0.75, fontSize: 36, bold: true, color: accent, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
    s.addText(statLabel, { x: 9.1, y: 5.05, w: 3.4, h: 0.65, fontSize: 13, color: C.text2, valign: "top", margin: 0, isTextBox: true });
    linkButton(s, "Open the live simulation", url, 8.9, 5.95, 3.8, accentHex);
    s.addText([{ text: url, options: { hyperlink: { url } } }], { x: 0.6, y: 6.3, w: 7.9, h: 0.35, fontSize: 12, color: C.text2, margin: 0, isTextBox: true });
    s.addNotes(notes);
  };

  // ================= 11. Physics result =================
  await resultSlide("Result: Claude’s projectile motion lab", "Physics example", "phys.png", C.accent1, H.accent1, [
    "Animated trajectory with trails",
    "Gravity presets and a drag toggle",
    "Range-vs-angle chart, prediction questions",
    "Assumptions and limitations section",
  ], "40.8 m", "Range at 20 m/s, 45°, g = 9.81. Matches R = v₀² sin2θ / g", PHYS_URL,
    "Live link: " + PHYS_URL + "\nDemonstrate: launch at 30°, 45° and 60°, then switch to the Moon, then turn drag on and watch the best angle in the chart drop below 45°.");

  // ---------- video slide helper ----------
  const videoSlide = async (title, section, file, poster, accentHex, steps, url) => {
    const s = content(title, section);
    s.addMedia({ type: "video", path: VID + file, cover: img64(poster), x: 0.6, y: 1.45, w: 7.95, h: 4.97, objectName: "demo video" });
    s.addText("In this demo", { x: 8.95, y: 1.5, w: 3.75, h: 0.5, fontSize: 19, bold: true, color: C.text1, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
    s.addText(steps.map((t, i) => ({ text: t, options: { bullet: { type: "number" }, breakLine: i < steps.length - 1 } })),
      { x: 8.95, y: 2.05, w: 3.75, h: 3.6, fontSize: 15, color: C.text1, paraSpaceAfter: 8, valign: "top", margin: 0, isTextBox: true });
    linkButton(s, "Try it yourself", url, 8.95, 5.82, 3.75, accentHex);
    s.addText("Click the video to play it during the slideshow", { x: 0.6, y: 6.5, w: 7.95, h: 0.35, fontSize: 12, italic: true, color: C.text2, margin: 0, isTextBox: true });
  };

  // ================= 12. Physics video =================
  await videoSlide("Demo video: the physics simulation in action", "Physics example", "projectile-motion-demo.mp4", "phys-poster.png", H.accent1, [
    "Launch at 45° on Earth: 40.8 m",
    "Lower to 30°: shorter range",
    "Switch to the Moon: about 6× further",
    "Turn on drag: range drops by 29%",
  ], PHYS_URL);

  // ================= 13. Math prompt =================
  pres.addSection({ title: "Math example" });
  const mathFields = [
    ["Subject/course", "Calculus I / pre-calculus"],
    ["Topic", "Quadratic functions and transformations f(x) = a(x − h)² + k, with the derivative and a tangent line"],
    ["Learning goal", "Students understand how a, h and k stretch, reflect and shift a parabola, and connect the vertex, roots, discriminant and derivative (slope of the tangent)"],
    ["Variables students can change", "Sliders for a (−5 to 5, not 0), h (−10 to 10), k (−10 to 10); a movable point x₀ for the tangent; a toggle to show the parent graph y = x²"],
    ["Results students should observe", "Live graph on a coordinate grid; vertex and axis of symmetry; real roots or “none”; discriminant; standard form ax² + bx + c; tangent line at x₀ and its slope f′(x₀)"],
  ];
  const mathPrompt = "Build a working browser-based interactive educational simulation for university students.\n" +
    mathFields.map(([k, v]) => `${k}: ${v}.`).join("\n") +
    "\n\nRequirements:\n1. Create a clear, accessible interface with a short explanation of the concept.\n2. Add working controls so students can change variables and immediately see results.\n3. Show results using appropriate values, charts, diagrams or animations.\n4. Include Reset and “Challenge me” buttons (show a target parabola for students to match).\n5. Add 2–3 prediction questions (What happens when a is negative? When are there no real roots? Where is the tangent horizontal?).\n6. Explain the result in plain language after each change.\n7. Use exact formulas: the quadratic formula for roots, and f′(x) = 2a(x − h). Do not invent facts.\n8. Add a “Model assumptions and limitations” section (real roots only, limited graph window, rounding).\n9. Make all controls functional; do not create a static mock-up.\n10. Use free, browser-based code and libraries only. No paid APIs, accounts or databases.\n11. Test the main controls and calculations (a = 1, h = 2, k = −4 → roots x = 0 and x = 4, vertex (2, −4)). If anything fails, fix it.\nStart with a simple working version, then improve it. This is an educational model, so clearly explain where it simplifies reality.";
  await promptSlide("Math prompt: quadratic transformations", "Math example", "B9A3FF", mathFields, [
    "Exact formulas: quadratic formula, f′(x) = 2a(x − h)",
    "Buttons: Reset, “Challenge me” (match a target parabola)",
    "Predictions: a < 0? no real roots? horizontal tangent?",
    "Test: a = 1, h = 2, k = −4 → roots 0 and 4",
  ], "Full prompt pasted into Claude:\n\n" + mathPrompt);

  // ================= 14. Math result =================
  await resultSlide("Result: Claude’s quadratic explorer", "Math example", "math.png", C.accent2, H.accent2, [
    "Live parabola, vertex and roots",
    "Tangent line with slope f′(x₀)",
    "Discriminant and standard form",
    "“Challenge me” matching game",
  ], "x = 0, 4", "Roots for a = 1, h = 2, k = −4, vertex (2, −4). Matches the quadratic formula", MATH_URL,
    "Live link: " + MATH_URL + "\nDemonstrate: make a negative, push k above zero to remove the roots, move x₀ to the vertex to show a horizontal tangent, then press Challenge me.");

  // ================= 15. Math video =================
  await videoSlide("Demo video: the math simulation in action", "Math example", "quadratic-explorer-demo.mp4", "math-poster.png", H.accent2, [
    "Sweep a: stretch, then flip",
    "Shift h and k: the vertex moves",
    "Set (2, −4): roots at 0 and 4",
    "Move x₀: the tangent slope updates",
    "Press “Challenge me”",
  ], MATH_URL);

  // ================= 16. Validate =================
  pres.addSection({ title: "Wrap-up" });
  {
    const s = content("Step 4: preview, test and validate", "Wrap-up");
    const checks = [
      "Wait for the preview to load in Claude",
      "Change every slider and input: does the output update?",
      "Try Reset and every Run/Experiment button",
      "Check one or two outputs against a trusted textbook or equation",
      "Ask a colleague to try it without your help",
    ];
    for (let i = 0; i < checks.length; i++) {
      const y = 1.6 + i * 0.95;
      s.addImage({ data: await icon("FaCheckCircle", H.accent3), x: 0.6, y: y + 0.08, w: 0.5, h: 0.5, altText: "check" });
      s.addText(checks[i], { x: 1.3, y, w: 5.6, h: 0.68, fontSize: 17, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.3, y: 1.5, w: 5.4, h: 5.1, rectRadius: 0.12, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: "fix prompts" });
    s.addText("Then ask Claude to fix it", { x: 7.65, y: 1.8, w: 4.8, h: 0.5, fontSize: 21, bold: true, color: C.accent4, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
    const asks = [
      "“The Clear trails button doesn’t remove old paths. Please fix it and re-test.”",
      "“Check the range against R = v₀² sin2θ / g for 30°, 45° and 60°, and show the comparison.”",
      "“Add a table of x and f(x) values under the graph.”",
    ];
    s.addText(asks.map((t, i) => ({ text: t, options: { breakLine: i < asks.length - 1 } })),
      { x: 7.65, y: 2.45, w: 4.75, h: 3.9, fontSize: 16, color: C.background1, fontFace: "Courier New", paraSpaceAfter: 18, valign: "top", margin: 0, isTextBox: true });
  }

  // ================= 17. Responsible use =================
  {
    const s = content("Use AI simulations responsibly", "Wrap-up");
    const cards = [
      ["FaSearch", H.accent1, "Verify the science", "Check equations and outputs against a trusted reference before class."],
      ["FaListUl", H.accent2, "State assumptions", "Keep the limitations section visible so students know where the model simplifies reality."],
      ["FaGraduationCap", H.accent3, "A learning model", "Not a substitute for validated scientific tools in high-stakes settings."],
      ["FaTools", H.accent5, "Expect to debug", "Usage limits may apply and generated apps may need a few rounds of fixes."],
    ];
    for (let i = 0; i < 4; i++) {
      const x = 0.6 + i * 3.1;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.7, w: 2.8, h: 4.6, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: "card " + cards[i][2] });
      await circleIcon(s, cards[i][0], x + 0.3, 2.05, 0.95, cards[i][1]);
      s.addText(cards[i][2], { x: x + 0.3, y: 3.25, w: 2.25, h: 0.85, fontSize: 20, bold: true, color: C.text1, fontFace: THEME.headFontFace, valign: "top", margin: 0, isTextBox: true });
      s.addText(cards[i][3], { x: x + 0.3, y: 4.15, w: 2.25, h: 2.0, fontSize: 15, color: C.text2, valign: "top", margin: 0, isTextBox: true });
    }
  }

  // ================= 18. Your turn =================
  {
    const s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: "Wrap-up" });
    s.addText("Your turn: build your own simulation", { placeholder: "title" });
    s.addText("Pick a concept you teach, adapt the prompt, build it with Claude, then test and share it.", { placeholder: "body" });
    const plan = [["5 min", "Define"], ["15 min", "Build with Claude"], ["5 min", "Test"], ["5 min", "Share"]];
    for (let i = 0; i < 4; i++) {
      const x = 0.7 + i * 2.55;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 0.75, w: 2.3, h: 1.35, rectRadius: 0.1, fill: { color: i === 1 ? C.accent4 : C.text2 }, line: { color: i === 1 ? C.accent4 : C.text2 }, objectName: "time " + plan[i][1] });
      s.addText(plan[i][0], { x: x + 0.2, y: 0.85, w: 1.9, h: 0.55, fontSize: 24, bold: true, color: i === 1 ? C.text1 : C.background1, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
      s.addText(plan[i][1], { x: x + 0.2, y: 1.42, w: 2.0, h: 0.5, fontSize: 16, color: i === 1 ? C.text1 : C.background1, margin: 0, isTextBox: true });
    }
    s.addText([
      { text: "Physics demo: ", options: { bold: true, color: C.background1 } },
      { text: PHYS_URL, options: { hyperlink: { url: PHYS_URL }, color: C.accent3 } },
      { text: "", options: { breakLine: true } },
      { text: "Math demo: ", options: { bold: true, color: C.background1 } },
      { text: MATH_URL, options: { hyperlink: { url: MATH_URL }, color: C.accent3 } },
    ], { x: 0.7, y: 5.25, w: 9.5, h: 0.9, fontSize: 16, paraSpaceAfter: 6, margin: 0, isTextBox: true });
    s.addText("Questions & discussion", { x: 0.7, y: 6.35, w: 9, h: 0.6, fontSize: 24, bold: true, color: C.accent4, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
  }

  fs.mkdirSync("/home/user/personal-education/presentation", { recursive: true });
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
