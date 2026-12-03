import { Link } from "react-router";
import { Container } from "../components/layout/Container";
import { Badge } from "../components/ui/Badge";
import { SectionHeading } from "../components/ui/SectionHeading";
import {
  TechnicalBreakdownAccordion,
  type TechnicalBreakdownAccordionItem,
} from "../components/project/TechnicalBreakdownAccordion";

const technologies = [
  ["React 19", "Component-based interface rendering."],
  ["TypeScript 6", "Typed loader return values, component props, and schema-inferred product types."],
  ["React Router 8", "Data router setup, nested layout, product loader, lazy route modules, NavLink, and useLoaderData."],
  ["Vite 8", "Development server and production build tooling."],
  ["Tailwind CSS 4", "Utility classes used for the catalogue, header, and theme styling."],
  ["Zod 4", "Runtime validation of the DummyJSON product-list response with safeParse."],
  ["DummyJSON REST API", "External source for the product catalogue."],
  ["Native Fetch API", "HTTP request to the product endpoint using the route request signal."],
  ["ESLint 10", "Configured code-quality tooling; no automated test framework is installed."],
  ["JavaScript ES Modules", "Module format used by the Vite application."],
] as const;

// Temporary content to validate accordion interactions and sticky positioning.
// Replace these entries with source-verified MORA explanations after the UI is tested.
const createPlaceholderContent = (topic: string) => (
  <>
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Placeholder only</Badge>
      <span className="text-xs">Not evidence of an implemented MORA feature.</span>
    </div>

    <section className="space-y-2">
      <h3 className="font-semibold text-foreground">What it does</h3>
      <p>
        This is temporary sample content for the {topic} section. The final explanation will
        describe one specific API, component, or function in plain language while preserving the
        exact technical terminology. It should help a recruiter understand the topic before
        opening the repository.
      </p>
      <p>
        This second paragraph adds enough content to test scrolling inside a long explanation.
        The expanded heading should remain visible below the main site header while this text
        moves beneath it.
      </p>
    </section>

    <section className="space-y-2">
      <h3 className="font-semibold text-foreground">How the example is presented</h3>
      <p>
        The final case study will connect the API to its actual use in MORA: where it is called,
        what input it receives, what processing takes place, and which component consumes the
        result. This placeholder intentionally makes no claims about the MORA implementation.
      </p>
      <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
        <code>{`// Placeholder example only
const example = {
  input: "sample input",
  process: "example operation",
  output: "sample result",
};`}</code>
      </pre>
    </section>

    <section className="space-y-2">
      <h3 className="font-semibold text-foreground">Example workflow</h3>
      <ol className="list-inside list-decimal space-y-2">
        <li>A user starts an action in the interface.</li>
        <li>The relevant route or component receives the input.</li>
        <li>A processing step transforms the example value.</li>
        <li>The result is passed to the next UI layer.</li>
        <li>The interface displays the resulting state.</li>
      </ol>
    </section>

    <section className="space-y-2">
      <h3 className="font-semibold text-foreground">Implementation evidence</h3>
      <p>
        Final content will include the exact repository path and, when available, a link to the
        relevant commit and source lines. No source reference is attached to this placeholder.
      </p>
      <p className="rounded-lg border border-dashed border-border bg-page p-4 text-xs">
        Source reference: pending source audit.
      </p>
    </section>
  </>
);

const placeholderTechnicalBreakdown: readonly TechnicalBreakdownAccordionItem[] = [
  {
    id: "placeholder-api-example",
    title: "Placeholder — API breakdown example",
    supportingLabel: "Temporary content · sticky and scroll test",
    content: createPlaceholderContent("API breakdown"),
  },
  {
    id: "placeholder-component-example",
    title: "Placeholder — component breakdown example",
    supportingLabel: "Temporary content · independent toggle test",
    content: createPlaceholderContent("component breakdown"),
  },
  {
    id: "placeholder-data-flow-example",
    title: "Placeholder — data-flow breakdown example",
    supportingLabel: "Temporary content · sticky handoff test",
    content: createPlaceholderContent("data-flow breakdown"),
  },
];

const verifiedFeatures = [
  "Nested React Router layout with lazy-loaded Home and Products route modules.",
  "Product catalogue route that fetches DummyJSON products through a loader.",
  "Runtime validation of the product-list response before UI rendering.",
  "HTTP-status handling and a 502 response when API data does not match the schema.",
  "A six-column product-card grid displaying the first image, title, and price.",
  "Header navigation between Home and Products, plus the current theme toggle.",
] as const;

const plannedGroups = [
  [
    "Product detail improvements",
    "Complete product detail information, an image gallery, thumbnails, loading and fallback states, quantity selection, and add-to-cart controls.",
  ],
  [
    "Cart and wishlist",
    "Reusable product cards, quantity updates, subtotal calculation, stock limits, and local persistence for cart and wishlist state.",
  ],
  [
    "Authentication and checkout simulations",
    "Demo authentication, protected client-side routes, validated address forms, and simulated—not real—payment outcomes.",
  ],
  [
    "Quality and portfolio work",
    "Automated tests, accessibility improvements, performance review, screenshots, deployment, and fuller project documentation.",
  ],
] as const;

const screenshotPlaceholders = [
  "Product catalogue",
  "Product filters",
  "Product detail",
  "Responsive mobile layout",
] as const;

const sectionClasses = "py-14 md:py-24";
const bodyClasses = "mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg";

export const MoraProjectPage = () => {
  return (
    <>
      <section aria-labelledby="mora-title">
        <Container className={sectionClasses}>
          <Link
            to="/#projects"
            className="inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            ← Back to Projects
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Case Study</p>
              <Badge>In Development</Badge>
            </div>
            <h1 id="mora-title" className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              MORA
            </h1>
            <p className="mt-4 text-lg font-semibold text-primary">Frontend E-commerce Application</p>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              MORA is a frontend learning and portfolio project built with React and TypeScript.
              It currently retrieves a product catalogue from DummyJSON, validates the API response
              at runtime, and renders the verified products through a React Router data route.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-overview-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-overview-title"
            title="Project Overview"
            description="A frontend-only exploration of the foundations behind a catalogue-driven shopping experience."
          />
          <div className={bodyClasses}>
            <p>
              The project focuses on a practical learning goal: connecting a component-based UI to
              remote product data while preserving a clear boundary between an external API and the
              application. It is not a production store and does not include a custom backend.
            </p>
            <p className="mt-5">
              The intended journey is to browse a catalogue, inspect products, and eventually use
              filters and simulated purchase flows. At the current source state, the verified user
              experience is catalogue loading and product-card rendering; cart, checkout, payment,
              wishlist, and authentication are not implemented.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-background-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-background-title"
            title="Background, Goals & Scope"
            description="A deliberately small frontend scope for learning data routing, API integration, and runtime validation."
          />
          <div className={bodyClasses}>
            <p>
              MORA uses the DummyJSON product endpoint as a demo catalogue. The scope is entirely
              client-side: no custom API, persistent order system, or real transaction processing
              is present. Future cart and payment work is intended to be simulation only.
            </p>
            <p className="mt-5">
              The source establishes a base for progressively expanding the catalogue experience.
              It does not document business requirements, user research, a client engagement, or a
              production commerce workflow, so none are claimed here.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-role-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-role-title"
            title="Role & Contribution"
            description="Contribution attribution is kept separate from what the repository itself proves."
          />
          <div className={bodyClasses}>
            <p>
              The inspected repository verifies the implementation artifacts described in this case
              study, but it does not record authorship, team structure, AI-assisted activities, or
              a review log. Those details require confirmation before they can be presented as a
              first-person contribution story.
            </p>
            <p className="mt-5">
              Confirm before publication: which files and decisions were personally implemented,
              what AI assistance was used, and which manual browser checks or code reviews were
              completed for MORA itself.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-technology-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-technology-title"
            title="Technologies & Tools"
            description="Versions are verified from the inspected MORA package manifest."
          />
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {technologies.map(([name, description]) => (
              <div key={name} className="rounded-xl border border-border bg-surface p-5">
                <dt className="font-semibold text-foreground">{name}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="mora-technical-breakdown-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-technical-breakdown-title"
            title="Technical Implementation Breakdown"
            description="Temporary interaction preview. All entries below are placeholders, not verified MORA implementation details."
          />
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
            Open one or more items, then scroll through the expanded content. Each expanded
            heading should remain sticky below the main site header and stop at the end of its
            own accordion item.
          </p>
          <div className="mt-8">
            <TechnicalBreakdownAccordion items={placeholderTechnicalBreakdown} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-architecture-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-architecture-title"
            title="Architecture & Data Flow"
            description="The current source uses a small React Router data-routing structure."
          />
          <div className={bodyClasses}>
            <p>
              <code className="text-foreground">src/App.tsx</code> creates the browser router.
              Its root route renders <code className="text-foreground">src/components/Layout.tsx</code>,
              which provides the shared header and <code className="text-foreground">Outlet</code>.
              The <code className="text-foreground">/products</code> child route registers
              <code className="text-foreground"> listProductsLoader</code> and lazy-loads
              <code className="text-foreground"> src/pages/Products.tsx</code>.
            </p>
          </div>
          <ol className="mt-8 grid gap-3 text-sm leading-relaxed text-muted md:grid-cols-3">
            {[
              "Products route → listProductsLoader",
              "Fetch → DummyJSON /products?limit=0",
              "JSON response → Zod safeParse",
              "Validated products → loader return value",
              "useLoaderData → Products component",
              "ProductCard → catalogue grid",
            ].map((step, index) => (
              <li key={step} className="rounded-xl border border-border bg-surface p-4">
                <span className="font-semibold text-primary">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-foreground">{step}</p>
              </li>
            ))}
          </ol>
          <p className={`${bodyClasses} mt-8`}>
            The current <code className="text-foreground">Products.tsx</code> reads a
            <code className="text-foreground"> categor</code> search parameter and logs it, but
            no verified filter controls, filtering utility, sorting, or URL-synchronized filter UI
            exists in the inspected source yet.
          </p>
        </Container>
      </section>

      <section aria-labelledby="mora-features-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-features-title"
            title="Implemented Features"
            description="Only functionality verified in the inspected source is listed here."
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {verifiedFeatures.map((feature) => (
              <li key={feature} className="rounded-xl border border-border bg-surface p-5 text-base leading-relaxed text-muted">
                {feature}
              </li>
            ))}
          </ul>
          <p className={`${bodyClasses} mt-8`}>
            Current limitation: <code className="text-foreground">ProductCard</code> creates a
            relative product link, but the router does not yet configure a matching product-detail
            route. Product detail, route error boundaries, filtering, and query-state preservation
            therefore remain future work rather than implemented features.
          </p>
        </Container>
      </section>

      <section aria-labelledby="mora-decisions-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-decisions-title"
            title="Technical Decisions & Current Tradeoffs"
            description="Observed choices in the codebase, with their practical limitations."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">Loader at the data boundary</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Fetching in <code className="text-foreground">productsLoader.ts</code> keeps route
                data preparation outside the presentation component. The tradeoff is that the
                current route is still a small catalogue-only flow.
              </p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">Zod safeParse for API data</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The loader rejects malformed product payloads before rendering. The schema protects
                only the fields it defines; it is not a substitute for a complete product UI.
              </p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">Request cancellation support</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The loader passes <code className="text-foreground">request.signal</code> to
                fetch, allowing the router to cancel an obsolete request. It does not itself add
                caching or retry behavior.
              </p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">Lazy route modules</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Home and Products are imported through route-level lazy functions. This keeps the
                route configuration compact, while the application is still small enough that the
                performance impact should be measured before drawing conclusions.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-challenges-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-challenges-title"
            title="Observed Challenges & Next Technical Questions"
            description="These are source-backed concerns, not invented debugging stories."
          />
          <div className={bodyClasses}>
            <p>
              External API data can be malformed or unavailable. MORA addresses this with an HTTP
              status check and Zod validation, returning a 502 response for invalid payloads. A
              remaining limitation is the absence of a route error UI to present those failures to
              users.
            </p>
            <p className="mt-5">
              The source also shows an early query-parameter experiment, but not a working filter
              flow. Before claiming URL-synchronized filtering, the project needs implemented
              controls, validated query values, pure filtering logic, and observable results in the
              catalogue.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-gallery-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-gallery-title"
            title="Screenshots"
            description="No MORA screenshot assets were found in the inspected repository."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {screenshotPlaceholders.map((label) => (
              <figure key={label} className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-border bg-surface p-6 text-center">
                <figcaption className="text-sm leading-relaxed text-muted">
                  {label} screenshot needed
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-planned-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-planned-title"
            title="Next Features — Planned"
            description="These items are deliberately separated from verified implementation."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {plannedGroups.map(([title, description]) => (
              <article key={title} className="rounded-xl border border-primary bg-surface p-5">
                <Badge>Planned</Badge>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
              </article>
            ))}
          </div>
          <p className={`${bodyClasses} mt-8`}>
            The supplied case-study brief lists these intended directions. The requested MORA
            roadmap file was not available in the inspected local repository, so its current
            roadmap status should be confirmed before publishing more detailed commitments.
          </p>
        </Container>
      </section>

      <section aria-labelledby="mora-lessons-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-lessons-title"
            title="Learning Outcomes"
            description="The current code provides practice with foundational frontend concepts."
          />
          <div className={bodyClasses}>
            <p>
              The verified implementation demonstrates component composition, TypeScript types
              inferred from a Zod schema, React Router data APIs, REST API integration, runtime
              validation, HTTP error propagation, and responsive utility-first styling. It is a
              foundation for learning rather than evidence of mastery.
            </p>
          </div>
          <Link
            to="/#projects"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-secondary-hover active:bg-secondary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Back to Projects
          </Link>
        </Container>
      </section>
    </>
  );
};
