# Writing the design site

The site has two readers:

- **Marketing people** making something branded: a presentation, a poster,
  a social post, a sign. They need the colours, the logo and the type, ready
  to copy and download, and the few rules that keep them right. They do not
  know what a component, a prop or a token is, and should never need to.
- **Developers** building an Ådalen app. They need to see each part working,
  know when to use it, and then get the code.

Write so that both can use a page without reading all of it. In practice:

## Every page and every section starts with the picture

The live example (`<Demo>`) or the image comes first, right under the
heading, with at most one or two sentences before it. A reader should see
what a thing is before reading about it.

## Then the rules, short, in plain words

- **«When to use»**: one to three bullets, each a situation the reader
  recognises ("A list of things the reader opens one by one").
- **«Rules»**: three to six bullets, each one decision ("One primary button
  per form", "Never put the logo on orange"). No reasons longer than a clause.
- At most one `::: tip Do` and one `::: danger Don't` box per section, for
  the rule that matters most. A visual example beats a sentence.

Above the developer fold, no prop names, class names, CSS variables, file
paths or code words in running text. Say "the petrol button", "the muted
red for errors", "the grey page background", not `severity="danger"` or
`--color-status-danger-fg`. Component names (Callout, DataTable) are fine as
headings: developers search for them.

Short sentences. No history ("since 0.7.0", "the portal used to"), no
internal reasoning ("the trap is that Aura declares…"): that belongs in the
code comments and the changelog.

## Developers get a fold

Everything technical goes in one fold at the end of the section:

```md
::: details For developers

The import, the props that matter (a short table: prop, what it does),
the slots, the gotchas, and the demo's source:

<<< ./demos/CalloutTones.vue

:::
```

## Words

- English, plain, British spelling (colour, centre).
- The apps' own words in «guillemets»: «Avbryt», «Lagre».
- Example data is Ådalen's world, in Norwegian: forklifts («Linde H25»),
  rental machines, service orders («Ordre 40213»), customers
  («Bygg & Anlegg AS»).
- Never invent a rule. A rule comes from the profile manual
  (`profil/tokens.json`), the README, CLAUDE.md or a component's own comment.

## The components catalogue

Each component page lists its parts in `docs/components/catalogue/<page>.ts`
(`CatalogueEntry` in `docs/.vitepress/theme/catalogue.ts`): a name, one plain
sentence of what it is for, the link to its section, a group, and a small
static preview demo, which the catalogue shows scaled down. A new component
gets an entry in the same pull request.
