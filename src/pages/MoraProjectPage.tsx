import { Link } from "react-router";
import { Container } from "../components/layout/Container";
import { Badge } from "../components/ui/Badge";
import { SectionHeading } from "../components/ui/SectionHeading";
import {
  TechnicalBreakdownAccordion,
  type TechnicalBreakdownAccordionItem,
} from "../components/project/TechnicalBreakdownAccordion";

type SourceLinkProps = {
  path: string;
  label: string;
};

const REBUILD_SOURCE_BASE =
  "https://github.com/amri7x/e-commerce/blob/27b89da4c743fc45bbe74bf1ac69ed99ecebe98f/src";
const REBUILD_BRANCH_URL =
  "https://github.com/amri7x/e-commerce/tree/rebuild/deep-syntax-breakdown-1";
const REBUILD_COMMIT_URL =
  "https://github.com/amri7x/e-commerce/commit/27b89da4c743fc45bbe74bf1ac69ed99ecebe98f";

const SourceLink = ({ path, label }: SourceLinkProps) => (
  <a
    href={`${REBUILD_SOURCE_BASE}/${path}`}
    target="_blank"
    rel="noreferrer"
    className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
  >
    {label}
  </a>
);

const technologies = [
  {
    name: "React",
    version: "19",
    description:
      "Builds the interface from components and manages the application render tree.",
  },
  {
    name: "TypeScript",
    version: "6",
    description:
      "Types the loader result, schema-inferred product data, and component props.",
  },
  {
    name: "React Router",
    version: "8.5.1",
    description:
      "Defines the browser router, nested routes, lazy route modules, loaders, and loader-data access.",
  },
  {
    name: "Vite",
    version: "8.3.6",
    description:
      "Provides the development server and production build tooling declared by the project.",
  },
  {
    name: "Tailwind CSS",
    version: "4.3.5",
    description:
      "Provides utility-first styling for the current rebuild interface.",
  },
  {
    name: "Zod",
    version: "4.6.7",
    description:
      "Validates the external product-list payload at runtime before it is returned by the loader.",
  },
  {
    name: "DummyJSON",
    version: "REST API",
    description:
      "Supplies demo product data through the /products endpoint; it is an external data source, not a custom backend.",
  },
] as const;

const technicalBreakdown: readonly TechnicalBreakdownAccordionItem[] = [
  {
    id: "mora-app-entry",
    title: "React application entry — createRoot and StrictMode",
    supportingLabel: "Source implemented · learning checkpoint not separately recorded",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">What the entry point does</h3>
          <p>
            The entry file finds the root DOM element and asks React DOM to render the
            application into it. <code className="text-foreground">StrictMode</code> wraps the
            application during development, while <code className="text-foreground">ThemeProvider</code>
            provides theme state to descendants of <code className="text-foreground">App</code>.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)`}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Why the order matters</h3>
          <p>
            The provider is an ancestor of <code className="text-foreground">App</code>. That
            allows routed components such as the header to read the context with
            <code className="text-foreground"> useTheme()</code>. The non-null assertion on
            <code className="text-foreground"> getElementById("root")</code> tells TypeScript
            that the root element is expected to exist in the HTML document; it does not create
            that element.
          </p>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="main.tsx" label="src/main.tsx" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-theme-provider",
    title: "ThemeProvider — context, system preference, and persistence",
    supportingLabel: "Source implemented · separate from Stage 0–7 learning checkpoints",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Theme state</h3>
          <p>
            The source defines a theme value (<code className="text-foreground">light</code> or
            <code className="text-foreground"> dark</code>) and a preference value that can also
            be <code className="text-foreground">system</code>. The context exposes the effective
            theme, the saved preference, a preference setter, and a toggle function.
          </p>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">How the current source resolves it</h3>
          <ul className="list-inside list-disc space-y-2">
            <li>
              Reads <code className="text-foreground">theme-preference</code> from
              <code className="text-foreground"> localStorage</code>; unsupported or missing
              values fall back to <code className="text-foreground">system</code>.
            </li>
            <li>
              Uses <code className="text-foreground">matchMedia</code> to read and listen for
              operating-system theme changes.
            </li>
            <li>
              Applies the effective theme by toggling the <code className="text-foreground">dark</code>
              class on <code className="text-foreground">document.documentElement</code>.
            </li>
            <li>
              Persists preference changes and removes the media-query listener during effect
              cleanup.
            </li>
          </ul>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Boundary of this evidence</h3>
          <p>
            These behaviors are visible in the rebuild source. They are not counted as completed
            MORA Rebuild learning stages in the current roadmap snapshot, so the portfolio keeps
            source implementation separate from a user-confirmed learning checkpoint.
          </p>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="ThemeProvider.tsx" label="src/ThemeProvider.tsx" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-router",
    title: "React Router — nested routes, lazy modules, and loader registration",
    supportingLabel: "Stage 3 · mini-task and understanding passed",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Route structure</h3>
          <p>
            The application creates a browser router with a root layout route. The Home page is
            the index child; the Products page is another child route and registers the products
            loader. The shared layout renders the current child through
            <code className="text-foreground"> Outlet</code>.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        lazy: async () => {
          const { Home } = await import("./pages/Home")
          return { Component: Home }
        },
      },
      {
        path: "/products",
        loader: listProductsLoader,
        lazy: async () => {
          const { Products } = await import("./pages/Products")
          return { Component: Products }
        },
      },
    ],
  },
])`}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Function reference vs function call</h3>
          <p>
            The route config passes <code className="text-foreground">listProductsLoader</code>
            as a function reference. React Router controls when the loader runs for a matching
            navigation. The verified mini-task was specifically about passing the function
            reference rather than calling <code className="text-foreground">listProductsLoader()</code>
            while defining the route.
          </p>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Lazy route modules</h3>
          <p>
            The route configuration dynamically imports the page module and returns its
            <code className="text-foreground"> Component</code>. Lazy loading is implemented in
            source; the recorded Stage 3 learning checkpoint concerns loader registration.
          </p>
        </section>
        <p className="text-xs text-muted">
          Sources: <SourceLink path="App.tsx" label="src/App.tsx" /> and{" "}
          <SourceLink path="components/Layout.tsx" label="src/components/Layout.tsx" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-loader-fetch",
    title: "Products loader — fetch, HTTP status, and request cancellation",
    supportingLabel: "Stage 2 · code review, concept checkpoint, and runtime verification passed",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Loader input and return contract</h3>
          <p>
            React Router provides <code className="text-foreground">request</code> through
            <code className="text-foreground"> LoaderFunctionArgs</code>. The loader is typed to
            resolve to an array of <code className="text-foreground">DetailProduct</code> values.
            It requests the full demo catalogue from DummyJSON.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{[
              "export const listProductsLoader = async ({ request }: LoaderFunctionArgs): Promise<DetailProduct[]> => {",
              "  const response = await fetch(`${API_URL}?limit=0`, {",
              "    signal: request.signal,",
              "  })",
              "",
              "  if (!response.ok) {",
              "    throw new Response('', { status: response.status, statusText: response.statusText })",
              "  }",
              "  // response validation and return follow...",
              "}",
            ].join("\n")}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Why pass request.signal?</h3>
          <p>
            Passing <code className="text-foreground">request.signal</code> to
            <code className="text-foreground"> fetch</code> connects the request to the router's
            cancellation signal. If a navigation makes the pending loader request obsolete, the
            browser can abort that fetch. This does not add caching or retry behavior.
          </p>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">HTTP failure handling</h3>
          <p>
            A non-success HTTP response is rejected before JSON validation. The loader throws a
            Response carrying the upstream status and status text. The separate invalid-payload
            branch returns a 502 Bad Gateway response when the JSON shape fails validation.
          </p>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="loaders/productsLoader.ts" label="src/loaders/productsLoader.ts" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-zod-validation",
    title: "Zod safeParse — validating unknown API JSON at runtime",
    supportingLabel: "Stages 1–2 · schema/type complete; loader validation reviewed and runtime verified",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Treat external JSON as unknown</h3>
          <p>
            JSON returned by an external API is not trusted as a TypeScript product type merely
            because the application expects products. The helper explicitly declares its result as
            <code className="text-foreground"> Promise&lt;unknown&gt;</code>, so validation is
            required before the value is used as product data.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`const readJson = (
  response: Response,
): Promise<unknown> => response.json()

const result = listProductsSchema.safeParse(
  await readJson(response),
)

if (!result.success) {
  throw invalidApiData()
}

return result.data.products`}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Understanding the safeParse result</h3>
          <p>
            <code className="text-foreground">safeParse</code> returns a discriminated result.
            The code checks <code className="text-foreground">success</code> before accessing
            <code className="text-foreground"> data</code>. On success, the returned object has
            passed the schema. On failure, the loader throws the invalid-data Response instead of
            passing malformed data into the page.
          </p>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Checkpoint evidence</h3>
          <p>
            The Stage 2 review records the corrected schema key, the call to
            <code className="text-foreground"> throw invalidApiData()</code>, and returning
            <code className="text-foreground"> result.data.products</code>. The learner also
            explained why the loader must await the fetch response before checking
            <code className="text-foreground"> ok</code> and
            <code className="text-foreground"> status</code>. The roadmap records the runtime
            check as passed by the learner.
          </p>
        </section>
        <p className="text-xs text-muted">
          Sources: <SourceLink path="loaders/productsLoader.ts" label="src/loaders/productsLoader.ts" /> and{" "}
          <SourceLink path="schema/productsSchema.ts" label="src/schema/productsSchema.ts" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-api-response-shape",
    title: "DummyJSON response — separating the wrapper from product records",
    supportingLabel: "Stage 0 · API response-shape checkpoint complete",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">The response is an object, not a product array</h3>
          <p>
            The endpoint returns a top-level response object. Its
            <code className="text-foreground"> products</code> property contains the array of
            product records; metadata such as <code className="text-foreground">total</code>,
            <code className="text-foreground"> skip</code>, and
            <code className="text-foreground"> limit</code> belongs to the response wrapper.
            Each product record then contains the fields used by the card and schema.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{[
              "API response = {",
              "  products: Product[],",
              "  total: number,",
              "  skip: number,",
              "  limit: number,",
              "}",
              "",
              "Product = { id, title, brand?, category, price, images, ... }",
            ].join("\n")}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Why the distinction matters</h3>
          <p>
            The loader validates the response wrapper first, then returns only
            <code className="text-foreground"> result.data.products</code>. This gives the page
            the array it needs to render rather than the entire API response object.
          </p>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="schema/productsSchema.ts" label="src/schema/productsSchema.ts" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-schema-types",
    title: "Zod schema and TypeScript — z.object, z.array, optional, and z.infer",
    supportingLabel: "Stage 1 · schema and type checkpoint complete",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Model the API response shape</h3>
          <p>
            The schema describes an individual product and then uses it inside the response
            wrapper's <code className="text-foreground">products</code> array. This mirrors the
            JSON structure supplied by DummyJSON: the top-level value is an object, not an array.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`export const detailProductSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1),
  brand: z.string().trim().min(1).optional(),
  category: z.string().trim().min(1),
  price: z.number().nonnegative(),
  images: z.array(z.url()).min(1),
})

export const listProductsSchema = z.object({
  products: z.array(detailProductSchema),
})`}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Schema vs inferred TypeScript type</h3>
          <p>
            Zod checks actual values at runtime. <code className="text-foreground">z.infer</code>
            derives a TypeScript type from the schema for static checking during development.
            The inferred type does not validate API responses by itself.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`export type DetailProduct = z.infer<
  typeof detailProductSchema
>

export type ListProducts = z.infer<
  typeof listProductsSchema
>`}</code>
          </pre>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="schema/productsSchema.ts" label="src/schema/productsSchema.ts" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-loader-data",
    title: "useLoaderData — receiving data from the route loader",
    supportingLabel: "Stage 4 · mini-task and understanding passed",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">The handoff</h3>
          <p>
            The Products page reads the value returned by the route loader. The generic type
            argument references the loader function, allowing React Router to infer the loader's
            resolved data type. The page does not perform a second fetch for the same route data.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`const products = useLoaderData<
  typeof listProductsLoader
>()`}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">What the checkpoint covered</h3>
          <p>
            The learner correctly traced the handoff from the matching route's loader to the
            Products page and identified <code className="text-foreground">useLoaderData</code>
            as the consumer of that result. Repeated development logs under StrictMode should not
            be treated as proof of duplicate network requests; the Network panel and loader-level
            inspection are more appropriate for that question.
          </p>
        </section>
        <p className="text-xs text-muted">
          Sources: <SourceLink path="App.tsx" label="src/App.tsx" /> and{" "}
          <SourceLink path="pages/Products.tsx" label="src/pages/Products.tsx" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-list-rendering",
    title: ".map() and key — rendering a stable product list",
    supportingLabel: "Stage 5 · code review and concept check passed",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Render one card for each product</h3>
          <p>
            The array's <code className="text-foreground">map()</code> method returns a new array
            of React elements. Each product is passed to a ProductCard, and the product ID is used
            as the stable key on the element returned directly from the map callback.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`products.map((product) => (
  <ProductCard
    product={product}
    key={product.id}
  />
))`}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">Why the key belongs here</h3>
          <p>
            The mapped element is <code className="text-foreground">ProductCard</code>, so its
            <code className="text-foreground"> key</code> belongs on that element in the parent.
            A key placed only on an element inside ProductCard would not identify the sibling list
            at the mapping boundary. The review also distinguished
            <code className="text-foreground"> map()</code> from
            <code className="text-foreground"> forEach()</code>: map returns transformed values,
            while forEach is used for side effects and returns undefined.
          </p>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="pages/Products.tsx" label="src/pages/Products.tsx" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-product-card",
    title: "ProductCard — extracting a component with typed props",
    supportingLabel: "Stage 6 · code review, concept checkpoint, and runtime visual parity passed",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">The component contract</h3>
          <p>
            ProductCard receives one product object through its
            <code className="text-foreground"> product</code> prop. The prop type is built from
            <code className="text-foreground"> DetailProduct</code>, which is inferred from the
            Zod product schema. The parent still owns the array and maps over it.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{[
              "type ProductCardProps = {",
              "  product: DetailProduct",
              "}",
              "",
              "export const ProductCard = ({ product }: ProductCardProps) => (",
              "  <NavLink to={{ pathname: `${product.id}` }}>",
              "    <img src={product.images[0]} />",
              "    <p>{product.title}</p>",
              "    <p>{product.price}</p>",
              "  </NavLink>",
              ")",
            ].join("\n")}</code>
          </pre>
        </section>
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">What was verified</h3>
          <p>
            The review covered how the parent passes one object through props, how the child
            destructures that prop, and why the key stays on ProductCard in the parent's map.
            Runtime visual parity after extraction was subsequently confirmed by the learner.
          </p>
        </section>
        <p className="text-xs text-muted">
          Sources: <SourceLink path="components/ProductCard.tsx" label="src/components/ProductCard.tsx" /> and{" "}
          <SourceLink path="pages/Products.tsx" label="src/pages/Products.tsx" />
        </p>
      </div>
    ),
  },
  {
    id: "mora-search-params",
    title: "useSearchParams — reading URL query state",
    supportingLabel: "Stage 7 · learning checkpoint passed; current repository wiring needs correction",
    content: (
      <div className="space-y-5">
        <section className="space-y-2">
          <h3 className="font-semibold text-foreground">What the learning checkpoint verified</h3>
          <p>
            The roadmap records a manual check using
            <code className="text-foreground"> searchParams.get("category")</code>. The learner
            confirmed that <code className="text-foreground">?category=beauty</code> returns
            <code className="text-foreground"> "beauty"</code>, while a missing query returns
            <code className="text-foreground"> null</code>. Applying
            <code className="text-foreground"> ?? ""</code> normalizes the missing value to an
            empty string, which is suitable for the empty “All Categories” value of a controlled
            select. The roadmap records both Console Ninja runtime checks as passed.
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-page p-4 text-xs text-foreground">
            <code>{`const selectedCategory =
  searchParams.get("category") ?? ""`}</code>
          </pre>
        </section>
        <section className="space-y-2 rounded-lg border border-dashed border-border bg-page p-4">
          <h3 className="font-semibold text-foreground">Repository discrepancy found at the audited commit</h3>
          <p>
            The current <code className="text-foreground">src/pages/Products.tsx</code> in the
            selected rebuild commit actually reads
            <code className="text-foreground"> searchParams.get('categor')</code> (without the
            final “y”) and only sends the value to <code className="text-foreground">console.log</code>.
            That source key does not match the <code className="text-foreground">category</code>
            query used by the learning checkpoint. The repository also has no select control, URL
            update handler, or filtered product array yet. Therefore Stage 7 is valid learning
            evidence, but the branch must not be described as having a completed category filter.
          </p>
          <p>
            Stage 8 remains in progress: build the select, update the URL, and derive the visible
            products inline before extracting helper or UI components in later stages.
          </p>
        </section>
        <p className="text-xs text-muted">
          Source: <SourceLink path="pages/Products.tsx" label="src/pages/Products.tsx" />
        </p>
      </div>
    ),
  },
];

const verifiedFeatures = [
  {
    title: "React application bootstrap",
    detail:
      "The app mounts through createRoot, is wrapped in StrictMode, and receives theme context from ThemeProvider.",
    evidence: "Source implemented",
  },
  {
    title: "Nested data routes and lazy page modules",
    detail:
      "The root Layout hosts Home and Products child routes. The Products route registers a loader and both page modules are dynamically imported.",
    evidence: "Source implemented · Stage 3 learning checkpoint passed",
  },
  {
    title: "Remote product catalogue request",
    detail:
      "The loader fetches the DummyJSON product list, passes request.signal, and handles non-success HTTP responses.",
    evidence: "Source implemented · Stage 2 runtime verified",
  },
  {
    title: "Runtime payload validation",
    detail:
      "Unknown JSON is checked with the Zod response schema before typed product data is returned to the route.",
    evidence: "Source implemented · Stages 1–2 verified",
  },
  {
    title: "Typed loader-to-page and component flow",
    detail:
      "The Products page consumes loader data, maps products into cards, and passes each item through typed ProductCard props.",
    evidence: "Source implemented · Stages 4–6 passed",
  },
  {
    title: "Theme preference handling",
    detail:
      "ThemeProvider exposes light/dark/system preference, listens for OS changes, updates the document class, and stores the preference.",
    evidence: "Source implemented · learning checkpoint not separately recorded",
  },
] as const;

const learningCheckpoints = [
  { stage: "0", topic: "API response shape", status: "Complete" },
  { stage: "1", topic: "Zod schema and TypeScript inference", status: "Complete" },
  { stage: "2", topic: "Fetch, HTTP status, JSON, safeParse, and loader return", status: "Review + concept + runtime passed" },
  { stage: "3", topic: "Route loader registration", status: "Mini-task + understanding passed" },
  { stage: "4", topic: "useLoaderData handoff", status: "Mini-task + understanding passed" },
  { stage: "5", topic: ".map() and stable React key", status: "Review + concept passed" },
  { stage: "6", topic: "Typed ProductCard extraction", status: "Review + concept + runtime parity passed" },
  { stage: "7", topic: "useSearchParams and null fallback", status: "Review + both URL runtime checks passed" },
] as const;

const nextLearningStages = [
  {
    stage: "8",
    title: "One category filter inline",
    detail:
      "Add a controlled select, update the category query in the URL, and derive a filtered array without mutating the original products array.",
  },
  {
    stage: "9",
    title: "Extract filter logic helper",
    detail:
      "Move query parsing, validation, category options, and filtering logic into a reusable data helper after the inline flow works.",
  },
  {
    stage: "10",
    title: "Extract ProductFilters UI",
    detail:
      "Move the controls into a child component while the Products page keeps ownership of URL state and callbacks.",
  },
  {
    stage: "11",
    title: "Add brand, sorting, reset, and edge cases",
    detail:
      "Combine filters, ascending/descending price sorting, reset behavior, and invalid or unavailable query values.",
  },
  {
    stage: "12",
    title: "Quality checks",
    detail:
      "Check refresh, browser Back/Forward, empty states, accessibility, loading behavior, tests, and return navigation.",
  },
] as const;

const sectionClasses = "py-14 md:py-24";
const bodyClasses = "mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg";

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
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Project Case Study
              </p>
              <Badge>In Development</Badge>
              <Badge>Learning-driven rebuild</Badge>
            </div>
            <h1
              id="mora-title"
              className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            >
              MORA — E-commerce Frontend Rebuild
            </h1>
            <p className="mt-4 text-lg font-semibold text-primary">
              React · TypeScript · React Router · Zod
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              MORA Rebuild is a separate frontend practice project focused on understanding how
              product data moves through an application: from a remote API, into a route loader,
              through runtime validation, and onward to typed React components. The current
              learning record covers the core data flow and an initial URL-query exercise; a
              complete category filter is still in progress.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-overview-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-overview-title"
            title="Project Overview & Scope"
            description="A staged rebuild for learning the foundations of a catalogue-driven frontend."
          />
          <div className={bodyClasses}>
            <p>
              The first target outcome is intentionally narrow: fetch the product list from the
              DummyJSON REST API, validate the response, and render the product cards. The
              implementation uses React Router data APIs to keep the loading step outside the
              presentation component, and Zod to validate data received from the external API.
            </p>
            <p>
              This is a separate learning repository, not a claim that every rebuild feature is
              already integrated into the original MORA application. The repository currently
              demonstrates the catalogue data pipeline and product-card rendering. It does not
              represent a production commerce system, custom backend, or completed purchase flow.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">Project type</p>
              <p className="mt-2 font-semibold text-foreground">Separate practice rebuild</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Learning and portfolio project; no client delivery is claimed.</p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">Current focus</p>
              <p className="mt-2 font-semibold text-foreground">Product data pipeline</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Fetch → validate → load → render.</p>
            </article>
            <article className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">Learning progress</p>
              <p className="mt-2 font-semibold text-foreground">Stages 0–7 recorded</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Stage 8 category filtering remains in progress.</p>
            </article>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-technologies-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-technologies-title"
            title="Tools & Technologies"
            description="Package versions are taken from the selected MORA Rebuild branch manifest."
          />
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {technologies.map((technology) => (
              <div key={technology.name} className="rounded-xl border border-border bg-surface p-5">
                <dt className="font-semibold text-foreground">
                  {technology.name} <span className="text-sm font-normal text-muted">{technology.version}</span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{technology.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="mora-breakdown-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-breakdown-title"
            title="Technical Implementation Breakdown"
            description="Expand a topic to follow the actual source, its role in the data flow, and the related learning checkpoint."
          />
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
            The labels distinguish source implementation from learning evidence. A dependency or
            code artifact being present does not automatically mean the corresponding syntax has
            been independently mastered. Each expanded heading keeps the sticky behavior already
            implemented by the portfolio accordion component.
          </p>
          <div className="mt-8">
            <TechnicalBreakdownAccordion items={technicalBreakdown} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-architecture-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-architecture-title"
            title="Architecture & Data Flow"
            description="The current catalogue path from external data to the rendered product cards."
          />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["01", "DummyJSON API", "Supplies the product-list JSON response."],
              ["02", "productsLoader", "Fetches the endpoint, passes request.signal, and checks HTTP status."],
              ["03", "Unknown JSON → Zod", "The response is parsed as unknown and validated with safeParse."],
              ["04", "Typed loader result", "Only the validated products array is returned from the loader."],
              ["05", "Products page", "useLoaderData reads the result produced by the matched route loader."],
              ["06", "ProductCard grid", "map() renders one card per product with a stable product ID key."],
            ].map(([number, title, description]) => (
              <li key={number} className="rounded-xl border border-border bg-surface p-5">
                <span className="text-sm font-semibold text-primary">{number}</span>
                <h3 className="mt-2 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-xl border border-dashed border-border bg-page p-5">
            <h3 className="font-semibold text-foreground">Separate URL-query learning path</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              The Stage 7 exercise is about reading a query value and normalizing null to an empty
              string. It is not yet wired into the catalogue pipeline: there is no category select,
              URL update callback, or filtered array in the audited rebuild source.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-features-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-features-title"
            title="Implemented in the Rebuild Repository"
            description="These are source-backed implementation facts, with the evidence strength shown for each item."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {verifiedFeatures.map((feature) => (
              <article key={feature.title} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.detail}</p>
                <p className="mt-4 text-xs font-semibold text-primary">{feature.evidence}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-learning-evidence-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-learning-evidence-title"
            title="Learning Evidence — Stages 0–7"
            description="Progress recorded in the MORA Rebuild learning roadmap, not a blanket claim of mastery."
          />
          <div className="mt-8 overflow-hidden rounded-xl border border-border bg-surface">
            <div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 border-b border-border bg-page px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.9fr)]">
              <span>Stage</span>
              <span>Topic</span>
              <span className="hidden sm:block">Recorded evidence</span>
            </div>
            {learningCheckpoints.map((checkpoint) => (
              <div
                key={checkpoint.stage}
                className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.9fr)]"
              >
                <span className="font-semibold tabular-nums text-primary">{checkpoint.stage}</span>
                <span className="text-sm font-medium text-foreground">{checkpoint.topic}</span>
                <span className="col-start-2 text-xs leading-relaxed text-muted sm:col-start-auto">{checkpoint.status}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
            Stages 2 and 6 include user-confirmed runtime checks. Stage 7's learning checkpoint
            also records two Console Ninja checks. A separate discrepancy remains in the current
            source (`categor` instead of `category`); see the final SearchParams accordion item.
          </p>
        </Container>
      </section>

      <section aria-labelledby="mora-limitations-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-limitations-title"
            title="Current Limitations"
            description="What the audited rebuild branch does not yet demonstrate."
          />
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {[
              "Category filtering is not complete; the current source query key is misspelled and there is no select or filtered result array.",
              "Filter parsing and filtering helpers have not been extracted; that belongs to Stage 9.",
              "A reusable ProductFilters UI has not been implemented; that belongs to Stage 10.",
              "Brand filters, price sorting, reset behavior, and invalid-query edge cases are not implemented; they belong to Stage 11.",
              "The ProductCard links to an item path, but the audited router does not configure a matching product-detail route.",
              "No cart, wishlist, authentication, checkout, or payment flow is implemented in this rebuild branch.",
              "The package manifest has build and lint scripts, but no automated test runner is configured in the audited package manifest.",
              "The inspected branch does not provide evidence of a production deployment.",
            ].map((limitation) => (
              <li key={limitation} className="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted">
                {limitation}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="mora-next-stages-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-next-stages-title"
            title="Next Learning Stages"
            description="The next steps follow the MORA Rebuild roadmap in sequence."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {nextLearningStages.map((item) => (
              <article key={item.stage} className="rounded-xl border border-border bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Stage {item.stage}</p>
                <h3 className="mt-2 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                <p className="mt-3 text-xs font-semibold text-muted">
                  {item.stage === "8" ? "In progress" : "Not started in the latest roadmap snapshot"}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="mora-source-title">
        <Container className={sectionClasses}>
          <SectionHeading
            id="mora-source-title"
            title="Source & Evidence"
            description="The code and learning record used to prepare this case study."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">MORA Rebuild repository</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Branch: <code className="text-foreground">rebuild/deep-syntax-breakdown-1</code>
              </p>
              <a
                href={REBUILD_BRANCH_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                Open rebuild branch
              </a>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Audited commit: <code className="text-foreground">27b89da</code> — adding searchParams.
              </p>
              <a
                href={REBUILD_COMMIT_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                View audited commit
              </a>
            </article>
            <article className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">Key source files</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li><SourceLink path="main.tsx" label="src/main.tsx" /></li>
                <li><SourceLink path="App.tsx" label="src/App.tsx" /></li>
                <li><SourceLink path="ThemeProvider.tsx" label="src/ThemeProvider.tsx" /></li>
                <li><SourceLink path="loaders/productsLoader.ts" label="src/loaders/productsLoader.ts" /></li>
                <li><SourceLink path="schema/productsSchema.ts" label="src/schema/productsSchema.ts" /></li>
                <li><SourceLink path="pages/Products.tsx" label="src/pages/Products.tsx" /></li>
                <li><SourceLink path="components/ProductCard.tsx" label="src/components/ProductCard.tsx" /></li>
              </ul>
            </article>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            The current page describes a separate learning rebuild. Personal contribution details,
            such as the exact balance of independently written code, guided examples, and AI
            assistance, should only be added after that contribution history is explicitly
            confirmed. No client, team, or production-delivery claim is made here.
          </p>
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
