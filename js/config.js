/* ==========================================================================
   BLACK CLOVER VERSE: configuration
   Spoiler line: the anime (episodes 1-170, through the Spade Kingdom war).
   Records and details that only exist after that point are sp:"m" or sit in
   *M fields. Standing is a Magic Knight's rank in a squad, not a power score.
   ========================================================================== */
window.V = window.V || {};
window.V.data = window.V.data || {};
window.V.config = (() => {
  const V = () => window.V;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ROOT = (document.body && document.body.dataset.root) || "";
  const PAGE_DIR = "html/";
  const go = (f) => /^index\.html/.test(f) ? ROOT + f : (ROOT ? f : PAGE_DIR + f);

  return {
    site: {
      name: "Black Clover Verse", brand: "Black Clover", short: "Black Clover", storage: "blackcloverv",
      root: ROOT, pages: PAGE_DIR, pagesDir: PAGE_DIR,
      searchEmpty: "Try a name, squad, magic or grimoire.",
      searchHint: "Search knights, magic, devils…",
      mark: `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="bcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4df9a"/><stop offset=".55" stop-color="#e8c56a"/><stop offset="1" stop-color="#5fd39a"/></linearGradient></defs>
        <circle cx="20" cy="20" r="17.5" fill="none" stroke="url(#bcg)" stroke-width="2"/>
        <g fill="url(#bcg)"><ellipse cx="20" cy="11.5" rx="5.2" ry="7.4"/><ellipse cx="20" cy="11.5" rx="5.2" ry="7.4" transform="rotate(90 20 20)"/><ellipse cx="20" cy="11.5" rx="5.2" ry="7.4" transform="rotate(180 20 20)"/><ellipse cx="20" cy="11.5" rx="5.2" ry="7.4" transform="rotate(270 20 20)"/></g>
        <circle cx="20" cy="20" r="3.1" fill="#0a0b0e"/><path d="M20 23.4v7" stroke="url(#bcg)" stroke-width="2.4" stroke-linecap="round"/></svg>`
    },
    spoiler: {
      full: "Manga", safe: "Anime", badge: "Manga spoiler", locked: "Manga spoiler", lockedName: "Sealed record",
      coverage: "episodes 1-170, through the Spade Kingdom war",
      toggle: "Manga spoilers",
      tip: "Off: only what the anime has shown (episodes 1-170). On: everything the manga reveals after the Spade war.",
      onText: "Manga records and details after the anime are now visible.",
      offText: "Only anime events (episodes 1-170) are shown."
    },
    fx: { kind: "sparkles", colors: ["#e8c56a", "#5fd39a", "#e0455a", "#fff7df"] },
    sigil: { base: "#06070a" },

    types: {
      character: { data: "characters", label: "Character", plural: "Characters", color: "#e8c56a", folders: ["characters"], emblem: "person" },
      magic: { data: "magic", label: "Magic", plural: "Magic", color: "#5fd39a", folders: ["magic"], emblem: "magic" },
      devil: { data: "devils", label: "Devil", plural: "Devils", color: "#e0455a", folders: ["devils", "creatures"], emblem: "creature" },
      spirit: { data: "spirits", label: "Spirit", plural: "Spirits", color: "#7fd8ff", folders: ["spirits", "creatures"], emblem: "creature" },
      org: { data: "orgs", label: "Squad & faction", plural: "Squads & factions", color: "#c9a3ff", folders: ["squads", "backgrounds"], emblem: "org" }
    },
    typeLabel: (e) => e.kind || null,
    subtitle: {
      magic: (e) => { const u = V().refs(e, "users").map((id) => V().get(id)).filter((x) => x && V().visible(x)); return u.length ? u.map((x) => V().show.name(x)).join(", ") : e.kind; },
      devil: (e) => e.kind,
      spirit: (e) => e.kind,
      org: (e) => e.kind
    },

    /* Standing is a Magic Knight's rank, not a power level. */
    ranks: [
      { id: "wizard-king", label: "Wizard King", short: "WK", n: 4, color: "#f4df9a", note: "The strongest mage of the Clover Kingdom and commander of every Magic Knight squad." },
      { id: "captain", label: "Captain", short: "CPT", n: 3, color: "#e8c56a", note: "Leader of one of the nine Magic Knight squads." },
      { id: "vice-captain", label: "Vice-captain", short: "VC", n: 2, color: "#c9a3ff", note: "Second in command of a squad." },
      { id: "knight", label: "Magic Knight", short: "MK", n: 1, color: "#9aa7b8", note: "A ranked knight of a squad." }
    ],

    relations: {
      family: { label: "Family", color: "#f2b880" },
      mentor: { label: "Mentor", group: "Mentors", color: "#4dd0e1" },
      bond: { label: "Bond", group: "Friends & bonds", color: "#f48fb1" },
      ally: { label: "Ally", group: "Allies", color: "#66bb6a" },
      rival: { label: "Rival", group: "Rivals", color: "#ffa726" },
      enemy: { label: "Enemy", group: "Enemies", color: "#ef5350" },
      member: { label: "Member", group: "Squads & factions", color: "#8c9eff" },
      pact: { label: "Devil pact", group: "Devil pacts", color: "#e0455a" },
      spirit: { label: "Spirit pact", group: "Spirit pacts", color: "#7fd8ff" },
      magic: { label: "Magic", group: "Magic", color: "#5fd39a" }
    },
    refs: [
      { type: "magic", field: "users", t: "magic", here: "User", there: "Magic", power: true, powerLabel: "Magic" },
      { type: "devil", field: "contractors", t: "pact", here: "Contractor", there: "Devil", power: true, powerLabel: "Devils" },
      { type: "spirit", field: "contractors", t: "spirit", here: "Contractor", there: "Spirit", power: true, powerLabel: "Spirits" }
    ],
    labels: { window: "Knight record", powers: "Magic & pacts", forms: "Growth", abilities: "Skills & spells", effect: "Effect", rankSort: "Standing" },

    fields: {
      character: [
        ["Standing", (e, h) => h.rank(e)],
        ["Role", (e) => esc(e.role)],
        ["Squad / faction", (e, h) => h.orgs(e)],
        ["Magic", (e, h) => h.users("magic", e.id)],
        ["Grimoire", (e) => e.grimoire ? esc(e.grimoire) : '<span class="soft">Not shown</span>'],
        ["Status", (e) => esc(V().show.status(e))]
      ],
      magic: [["Classification", (e) => esc(e.kind)], ["Users", (e, h) => h.refs(e, "users")]],
      devil: [["Kind", (e) => esc(e.kind)], ["Contractor", (e, h) => h.refs(e, "contractors")]],
      spirit: [["Element", (e) => esc(e.kind)], ["Contract", (e, h) => h.refs(e, "contractors")]],
      org: [["Kind", (e) => esc(e.kind)], ["Led by", (e, h) => h.refs(e, "lead")], ["Known for", (e) => esc(e.known)]]
    },
    cardTags: (e) => {
      const out = [];
      if (e._type === "character") {
        const o = V().refs(e, "orgs").map((id) => V().get(id)).find((x) => x && V().visible(x) && x.kind === "Squad");
        if (o) out.push([o.short || o.name, o.color]);
        if (e.grimoire) out.push([e.grimoire]);
      }
      if (e._type === "magic") out.push([e.kind]);
      return out;
    },

    facets: {
      kind: { label: "Category", kind: "chips", get: (e) => e.kind },
      rank: { label: "Standing", kind: "chips", get: (e) => V().rankOf(e).id || "none",
        options: (list) => [...V().config.ranks.filter((r) => list.some((e) => V().visible(e) && V().rankOf(e).id === r.id)).map((r) => [r.id, r.label]),
          ...(list.some((e) => V().visible(e) && !V().rankOf(e).id) ? [["none", "Outside a squad"]] : [])] },
      org: { label: "Squad / faction", kind: "select", get: (e) => V().refs(e, "orgs"),
        options: (list) => { const s = new Set(); list.filter((e) => V().visible(e)).forEach((e) => V().refs(e, "orgs").forEach((o) => V().visible(V().get(o)) && s.add(o))); return [...s].map((id) => [id, V().show.name(V().get(id))]).sort((a, b) => a[1].localeCompare(b[1])); } },
      squad: { label: "Squad", kind: "select", get: (e) => V().refs(e, "orgs").filter((o) => (V().get(o) || {}).kind === "Squad"),
        options: (list) => V().ofType("org").filter((o) => o.kind === "Squad" && list.some((e) => V().visible(e) && V().refs(e, "orgs").includes(o.id))).map((o) => [o.id, o.name]) },
      kingdom: { label: "Kingdom", kind: "chips", get: (e) => V().refs(e, "orgs").filter((o) => (V().get(o) || {}).kind === "Kingdom"),
        options: (list) => V().ofType("org").filter((o) => o.kind === "Kingdom" && list.some((e) => V().visible(e) && V().refs(e, "orgs").includes(o.id))).map((o) => [o.id, o.name]) },
      side: { label: "Side", kind: "chips", get: (e) => e.side }
    },

    archive: {
      tabs: {
        characters: { type: "character", label: "All characters", title: "Character Archive", kicker: "Archive", unit: "characters",
          sub: "Every knight, royal, elf, devil and civilian on record. Click any card for the full profile.",
          facets: ["side", "rank", "squad"], sorts: ["order", "name", "rank", "links"] },
        squads: { type: "character", filter: (e) => V().refs(e, "orgs").some((o) => (V().get(o) || {}).kind === "Squad"), label: "Squads", title: "Magic Knight Squads", kicker: "The nine squads", unit: "knights",
          sub: "The nine squads of the Clover Kingdom and the knights who serve in them.", facets: ["squad", "rank"], sorts: ["order", "name", "links"] },
        villains: { type: ["character", "org"], filter: (e) => e.side === "Spade Kingdom" || e.side === "Eye of the Midnight Sun", label: "Villains", title: "Villains & Enemy Factions", kicker: "Threats", unit: "records",
          sub: "The Eye of the Midnight Sun, the Dark Triad and the devils behind them.", facets: ["org"], sorts: ["order", "name", "links"] },
        beings: { type: ["devil", "spirit"], label: "Devils & spirits", title: "Devils and Spirits", kicker: "Otherworld", unit: "beings",
          sub: "The devils of the underworld and the elemental spirits that choose a mage.", emptyText: "No entries yet." },
        orgs: { type: "org", label: "Squads & factions", title: "Squads and Factions", kicker: "Factions", unit: "groups",
          sub: "The Magic Knight squads, the three kingdoms and the orders that fight them.", facets: ["kind"], sorts: ["order", "name", "links"] }
      }
    },

    roster: {
      type: "character",
      filter: (e) => !!e.rank,
      tierRanks: ["wizard-king", "captain", "vice-captain", "knight"],
      searchHint: "Name, squad or magic…",
      spotlight: { ids: () => V().ofType("character").filter((e) => e.rank === "captain" || e.rank === "wizard-king").map((e) => e.id) },
      filters: [["squad", "Squad", (e) => V().refs(e, "orgs").filter((o) => (V().get(o) || {}).kind === "Squad")], ["side", "Side", (e) => e.side]],
      columns: [
        ["name", "Name", (e) => V().show.name(e)],
        ["rank", "Standing", (e) => { const r = V().rankOf(e); return `<span class="rank inline" style="--c:${r.color}">${esc(r.short)}</span> ${esc(r.label)}`; }, (e) => V().rankOf(e).n],
        ["squad", "Squad", (e) => { const o = V().refs(e, "orgs").map((id) => V().get(id)).find((x) => x && x.kind === "Squad"); return o ? esc(o.short || o.name) : '<span class="soft">—</span>'; }, (e) => { const o = V().refs(e, "orgs").map((id) => V().get(id)).find((x) => x && x.kind === "Squad"); return o ? (o.short || o.name) : ""; }],
        ["magic", "Magic", (e, h) => h.users("magic", e.id) || '<span class="soft">Not stated</span>', () => ""],
        ["grimoire", "Grimoire", (e) => esc(e.grimoire || "—"), (e) => e.grimoire || ""],
        ["status", "Status", (e) => esc(V().show.status(e)), (e) => V().show.status(e)]
      ],
      groups: () => V().ofType("org").filter((g) => g.kind === "Squad")
    },

    explorer: {
      magic: {
        type: "magic",
        facet: ["kind", "Classification", (e) => e.kind],
        facetOrder: ["Elemental", "Rare", "Devil power"],
        tag: (e) => e.kind,
        pickTitle: "Pick a magic",
        detail: (e, h) => `<p>${esc(e.bio)}</p><h4>Users</h4><div class="chip-row">${h.refs(e, "users") || '<span class="soft">No visible user</span>'}</div>
          ${e.canon === "check" ? '<p class="note-check">Some details of this entry still need checking against the source.</p>' : ""}`,
        intro: () => `<p class="lead">Every mage is born with an attribute, and the grimoire they receive shapes what that attribute can do. Anti-Magic is the exception: it is not mana at all, and it is the only thing that reliably cuts a devil's spell.</p>`
      },
      grimoires: {
        type: "character",
        filter: (e) => !!e.grimoire,
        facet: ["grimoire", "Grimoire", (e) => e.grimoire],
        facetOrder: ["Five-leaf", "Four-leaf", "Three-leaf"],
        tag: (e) => `Grimoire: ${e.grimoire}`,
        pickTitle: "Pick a character",
        emptyText: "No grimoires recorded yet.",
        detail: (e, h) => `<div class="grimoire-figure" aria-hidden="true">${Array.from({ length: e.grimoire === "Five-leaf" ? 5 : e.grimoire === "Four-leaf" ? 4 : 3 }, () => "<i></i>").join("")}</div>
          <div class="stat-table"><div class="k">Grimoire</div><div>${esc(e.grimoire)}</div><div class="k">Magic</div><div>${h.users("magic", e.id) || "Not stated"}</div><div class="k">Standing</div><div>${h.rank(e)}</div></div>
          <p>${esc(e.grimoireNote || e.bio)}</p>`,
        intro: () => `<p class="lead">A grimoire chooses its mage at the age of fifteen. Three leaves stand for faith, hope and love; a fourth is said to bring luck; the fifth leaf belongs to the devil. The leaf count does not decide strength, but it does decide what a grimoire can hold.</p>`
      }
    },

    compare: {
      type: "character",
      defaults: ["asta", "yuno"],
      ladder: ["knight", "vice-captain", "captain", "wizard-king"],
      rows: [
        ["Standing", (e, h) => h.rank(e)],
        ["Side", (e) => esc(e.side)],
        ["Squad / faction", (e, h) => h.orgs(e)],
        ["Magic", (e, h) => h.users("magic", e.id)],
        ["Grimoire", (e) => esc(e.grimoire || "")],
        ["Devil / spirit", (e) => esc([...V().refs(e, "contractors")].join(", "))],
        ["Connections", (e) => String(V().relations(e.id).length)],
        ["Status", (e) => esc(V().show.status(e))]
      ],
      note: "This page compares recorded facts only. Black Clover gives no official stat totals, so none are invented here."
    },

    network: { types: ["character", "org", "devil", "spirit"], start: "asta" },

    timelineKinds: {
      event: { label: "Turning point", color: "#e8c56a" },
      battle: { label: "Battle", color: "#ff8a65" },
      reveal: { label: "Revelation", color: "#5fd39a" }
    },

    nav: [
      ["home", go("index.html"), "Home"],
      ["archive", go("archive.html"), "Archive"],
      ["roster", go("captains.html"), "Knights"],
      ["explorer-magic", go("magic.html"), "Magic"],
      ["explorer-grimoires", go("grimoires.html"), "Grimoires"],
      ["compare", go("compare.html"), "Compare"],
      ["network", go("network.html"), "Relations"],
      ["timeline", go("timeline.html"), "Timeline"]
    ],
    quick: [
      [go("archive.html#characters"), "Character Archive", "Every knight, royal, elf and devil"],
      [go("archive.html#squads"), "Magic Knight Squads", "The nine squads and their knights"],
      [go("captains.html"), "Captains & Wizard King", "The standing of every squad leader"],
      [go("magic.html"), "Magic explorer", "Every attribute by classification"],
      [go("grimoires.html"), "Grimoire gallery", "Three, four and five leaves"],
      [go("archive.html#villains"), "Villains", "The Eye of the Midnight Sun and the Dark Triad"],
      [go("archive.html#beings"), "Devils & spirits", "The otherworld"],
      [go("compare.html"), "Compare", "Two characters side by side"],
      [go("network.html"), "Relationship map", "Squads, family, rivals and pacts"],
      [go("timeline.html"), "Story timeline", "From Hage to the Spade war"]
    ],

    home: {
      stats: [
        ["Characters", () => V().ofType("character").filter((e) => V().visible(e)).length, go("archive.html#characters")],
        ["Captains", () => V().ofType("character").filter((e) => V().visible(e) && e.rank === "captain").length, go("captains.html")],
        ["Magic", () => V().ofType("magic").filter((e) => V().visible(e)).length, go("magic.html")],
        ["Relationships", () => V().data.links.filter((l) => V().linkVisible(l)).length, go("network.html")],
        ["Timeline events", () => V().data.timeline.filter((t) => t.sp !== "m" || V().spoilers.on).length, go("timeline.html")]
      ],
      featuredTypes: ["character"],
      featuredLimit: 8,
      sections: [
        { title: "Character Archive", text: "Search, filter and sort every character.", href: go("archive.html#characters"), icon: "✦", color: "#e8c56a", count: () => `${V().ofType("character").filter((e) => V().visible(e)).length} records` },
        { title: "Magic Knight Squads", text: "The nine squads of the Clover Kingdom.", href: go("archive.html#squads"), icon: "⚔", color: "#c9a3ff" },
        { title: "Captains & Wizard King", text: "Who leads each squad, and who leads them all.", href: go("captains.html"), icon: "♛", color: "#f4df9a" },
        { title: "Magic Attributes", text: "Explore every magic by type and user.", href: go("magic.html"), icon: "✧", color: "#5fd39a" },
        { title: "Grimoires", text: "Three, four and five-leaf grimoires.", href: go("grimoires.html"), icon: "❧", color: "#a5d6a7" },
        { title: "Devils & Spirits", text: "The powers that make a pact.", href: go("archive.html#beings"), icon: "❦", color: "#e0455a" },
        { title: "Villains", text: "The Eye of the Midnight Sun and the Dark Triad.", href: go("archive.html#villains"), icon: "✠", color: "#ef5350" },
        { title: "Compare", text: "Two characters side by side, facts only.", href: go("compare.html"), icon: "⇄", color: "#66bb6a" },
        { title: "Relationship map", text: "An interactive graph of every bond.", href: go("network.html"), icon: "❖", color: "#f48fb1" },
        { title: "Story Timeline", text: "From Hage to the Spade Kingdom war.", href: go("timeline.html"), icon: "⌛", color: "#4dd0e1" }
      ],
      spotlight: {
        kicker: "The nine captains", title: "Who commands the squads", cta: "Open the knight ranking", href: go("captains.html"),
        text: "Eight squad captains and the Wizard King above them. Every one of them is a wall Asta and Yuno have to climb.",
        ids: () => ["julius", "yami", "william", "nozel", "fuegoleon", "mereoleona", "charlotte", "jack", "rill", "dorothy", "kaiser"]
      }
    },

    emblems: {
      person: '<path d="M150 128a30 30 0 1 1 0 60a30 30 0 1 1 0-60z" fill-opacity=".85"/><path d="M92 286c6-48 30-74 58-74s52 26 58 74z" fill-opacity=".55"/><path d="M106 112l44-30 44 30" fill="none" stroke-width="5"/>',
      magic: '<path d="M150 110l14 60 60 14-60 14-14 60-14-60-60-14 60-14z" fill-opacity=".85"/><circle cx="150" cy="184" r="70" fill="none" stroke-width="3" stroke-dasharray="6 8"/>',
      creature: '<path d="M96 222c14-52 54-78 100-64 30 9 44 34 36 56-18-8-36-4-46 12-22-18-58-22-90-4z" fill-opacity=".7"/><circle cx="196" cy="186" r="6" fill="#06070a"/><path d="M118 174l-26-42M172 158l8-44" stroke-width="5" fill="none" stroke-linecap="round"/>',
      org: '<path d="M100 270V150l50-40 50 40v120z" fill-opacity=".3" stroke-width="5"/><path d="M128 270v-56h44v56M150 110v-30" stroke-width="5" fill="none"/><circle cx="150" cy="168" r="12"/>',
      default: '<circle cx="150" cy="200" r="40"/>'
    }
  };
})();
