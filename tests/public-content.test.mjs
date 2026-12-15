import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Run real loader handlers without a web server or network access.
const startStub =
  "data:text/javascript," +
  encodeURIComponent(
    "export const createServerFn = () => ({ inputValidator() { return this; }, handler(fn) { return fn; } });",
  );
const supabaseStub =
  "data:text/javascript," +
  encodeURIComponent("export const createClient = () => globalThis.__contentTestClient;");
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "@tanstack/react-start") return { url: startStub, shortCircuit: true };
    if (specifier === "@supabase/supabase-js") return { url: supabaseStub, shortCircuit: true };
    if (specifier === "./public-content-result") {
      return nextResolve(
        new URL("../src/lib/public-content-result.ts", import.meta.url).href,
        context,
      );
    }
    return nextResolve(specifier, context);
  },
});

process.env.SUPABASE_URL = "https://example.supabase.co";
process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
const loaders = await import("../src/lib/content.functions.ts");
const { CONTENT_UNAVAILABLE } = await import("../src/lib/public-content-result.ts");

function useResponses(responses = {}) {
  function query(source) {
    let single = false;
    const builder = {
      select() {
        return this;
      },
      eq() {
        return this;
      },
      order() {
        return this;
      },
      limit() {
        return this;
      },
      maybeSingle() {
        single = true;
        return this;
      },
      then(resolve, reject) {
        return Promise.resolve(responses[source] ?? { data: single ? null : [], error: null }).then(
          resolve,
          reject,
        );
      },
    };
    return builder;
  }
  globalThis.__contentTestClient = { from: query, rpc: query };
}

async function expectFailure(run, source) {
  const original = console.error;
  const logs = [];
  console.error = (...args) => logs.push(args);
  try {
    await assert.rejects(
      run,
      (error) =>
        error.message === CONTENT_UNAVAILABLE && !error.message.includes("internal diagnostic"),
    );
    assert.ok(logs.some((args) => args[0].startsWith(`[public-content:${source}]`)));
  } finally {
    console.error = original;
  }
}
const failure = { data: null, error: { code: "TEST_ERROR", message: "internal diagnostic" } };

test("successful empty results stay empty, not errors", async () => {
  useResponses();
  const home = await loaders.getHomeContent();
  assert.deepEqual(home.products, []);
  assert.deepEqual(home.testimonials, []);
  assert.equal(await loaders.getProductBySlug({ data: { slug: "missing" } }), null);
  assert.equal(await loaders.getBundleBySlug({ data: { slug: "missing" } }), null);
});

for (const [source, diagnostic] of [
  ["products", "products"],
  ["bundles", "bundles"],
  ["free_resources", "free_resources"],
  ["webinars", "webinars"],
  ["media_appearances", "media_appearances"],
  ["get_public_consultation", "consultation"],
  ["testimonials", "testimonials"],
]) {
  test(`homepage reports ${source} failure instead of hiding the section`, async () => {
    useResponses({ [source]: failure });
    await expectFailure(() => loaders.getHomeContent(), diagnostic);
  });
}

for (const [source, diagnostic] of [
  ["site_content", "site_content"],
  ["get_public_contact_settings", "contact_settings"],
  ["get_public_payment_settings", "payment_settings"],
]) {
  test(`global content reports ${source} failures`, async () => {
    useResponses({ [source]: failure });
    await expectFailure(() => loaders.getGlobalContent(), diagnostic);
  });
}

test("product query failures are not treated as missing products", async () => {
  useResponses({ products: failure });
  await expectFailure(() => loaders.getProductBySlug({ data: { slug: "sample" } }), "product");
});

test("bundle query failures are not treated as missing bundles", async () => {
  useResponses({ bundles: failure });
  await expectFailure(() => loaders.getBundleBySlug({ data: { slug: "sample" } }), "bundle");
});

test("bundle product failures do not return a bundle with missing contents", async () => {
  useResponses({
    bundles: { data: { id: "bundle", include_consultation: false }, error: null },
    bundle_products: failure,
  });
  await expectFailure(
    () => loaders.getBundleBySlug({ data: { slug: "sample" } }),
    "bundle_products",
  );
});

test("bundled consultation failures are visible", async () => {
  useResponses({
    bundles: { data: { id: "bundle", include_consultation: true }, error: null },
    get_public_consultation: failure,
  });
  await expectFailure(
    () => loaders.getBundleBySlug({ data: { slug: "sample" } }),
    "bundle_consultation",
  );
});

test("consultation query failures are visible", async () => {
  useResponses({ get_public_consultation: failure });
  await expectFailure(() => loaders.getConsultation(), "consultation");
});

test("missing configuration exposes no credentials or low-level errors", async () => {
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  delete process.env.SUPABASE_PUBLISHABLE_KEY;
  try {
    await expectFailure(() => loaders.getGlobalContent(), "configuration");
  } finally {
    process.env.SUPABASE_PUBLISHABLE_KEY = key;
  }
});
