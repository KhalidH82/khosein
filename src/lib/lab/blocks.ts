export const templates = {
  Hero: { title: "Field notes", intro: "Explore a season of workshops in the city garden." },
  "Rich text": {
    heading: "About the garden",
    body: "Visit the greenhouse and meet the growers.\n\nAll experience levels are welcome.",
  },
  Cards: { heading: "Workshops", items: "Seed saving\nUrban composting\nGarden design" },
  "Call to action": {
    title: "Learn about community gardens",
    label: "Read on Wikipedia",
    url: "https://en.wikipedia.org/wiki/Community_gardening",
  },
  Accordion: { question: "What should I bring?", answer: "Bring a notebook and a refillable bottle." },
  "Feature list": { heading: "Included", items: "Guided tour\nField notebook\nSeed samples" },
  Media: { caption: "A study in green", alt: "Two leaves on a stem in a circular frame" },
};
export type Kind = keyof typeof templates;
export type Block = {
  [K in Kind]: { id: string; type: K; tone: "Plain" | "Tinted"; fields: (typeof templates)[K] };
}[Kind];
export const kinds = Object.keys(templates) as Kind[];
export function createBlock(type: Kind, id: string): Block {
  return {
    type,
    id,
    tone: type === "Hero" ? "Tinted" : "Plain",
    fields: { ...templates[type] },
  } as Block;
}
export function starter() {
  return [createBlock("Hero", "a"), createBlock("Cards", "b"), createBlock("Accordion", "c")];
}
export function validURL(input: string) {
  try {
    return new URL(input).protocol === "https:";
  } catch {
    return false;
  }
}
export function parseBlocks(json: string): Block[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data) || data.length > 40) throw Error("Invalid page size");
  const ids = new Set<string>();
  return data.map((raw) => {
    if (
      !raw ||
      !kinds.includes(raw.type) ||
      typeof raw.id !== "string" ||
      !/^[-\w]{1,80}$/.test(raw.id) ||
      ids.has(raw.id) ||
      !["Plain", "Tinted"].includes(raw.tone)
    )
      throw Error("Invalid block");
    ids.add(raw.id);
    const b = createBlock(raw.type, raw.id);
    b.tone = raw.tone;
    for (const key of Object.keys(b.fields)) {
      const value = raw.fields?.[key];
      if (typeof value !== "string" || value.length > 1500) throw Error("Invalid field");
      Object.assign(b.fields, { [key]: value });
    }
    return b;
  });
}
export function edit(b: Block, key: string, value: string): Block {
  if (!Object.hasOwn(b.fields, key)) throw Error("Unknown field");
  return { ...b, fields: { ...b.fields, [key]: value.slice(0, 1500) } } as Block;
}
export function rearrange(
  blocks: Block[],
  id: string,
  action: "up" | "down" | "remove" | "duplicate",
  newId?: string,
) {
  const i = blocks.findIndex((b) => b.id === id);
  const next = [...blocks];
  if (i < 0) return next;
  if (action === "remove") next.splice(i, 1);
  else if (action === "duplicate") {
    if (!newId || blocks.some((b) => b.id === newId)) throw Error("Unique ID required");
    next.splice(i + 1, 0, { ...blocks[i], id: newId });
  } else {
    const j = i + (action === "up" ? -1 : 1);
    if (next[j]) [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
