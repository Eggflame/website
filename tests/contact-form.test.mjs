import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import test from "node:test";
import ts from "typescript";
import {
  validateEmail,
  validateName,
  validateMessage,
} from "../src/utils/validation.ts";

// Exercise the actual Astro client script without making external submissions.
const source = readFileSync(
  new URL("../src/components/ContactForm.astro", import.meta.url),
  "utf8",
)
  .split("<script>")[1]
  .split("</script>")[0]
  .replace(
    /import\s*\{[\s\S]*?\}\s*from\s*["']\.\.\/utils\/validation["'];?/,
    "",
  );
const script = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022 },
}).outputText;

function setup({ success = true, reject = false } = {}) {
  let submissions = 0;
  let focused;
  const elements = new Map();
  for (const id of [
    "submit-button",
    "submit-text",
    "submit-loading",
    "success-message",
    "error-message",
    "error-text",
    "name",
    "name-error",
    "email",
    "email-error",
    "message",
    "message-error",
    "access_key",
  ]) {
    const classes = new Set(["hidden"]);
    elements.set(id, {
      value: "",
      textContent: "",
      disabled: false,
      attributes: {},
      listeners: {},
      classList: {
        add: (name) => classes.add(name),
        remove: (name) => classes.delete(name),
        contains: (name) => classes.has(name),
        toggle(name, on) {
          if (on) classes.add(name);
          else classes.delete(name);
        },
      },
      setAttribute(name, value) {
        this.attributes[name] = value;
      },
      addEventListener(name, fn) {
        this.listeners[name] = fn;
      },
      focus() {
        focused = id;
      },
      scrollIntoView() {},
    });
  }
  const field = (id) => elements.get(id);
  field("access_key").value = "test-key";
  field("name").value = "Ada";
  field("email").value = "ada@example.com";
  field("message").value = "A campaign for developers.";
  const form = {
    action: "https://api.web3forms.com/submit",
    listeners: {},
    querySelector(selector) {
      return field(selector.startsWith("#") ? selector.slice(1) : "access_key");
    },
    addEventListener(name, fn) {
      this.listeners[name] = fn;
    },
    reset() {
      for (const id of ["name", "email", "message"]) field(id).value = "";
    },
  };
  runInNewContext(script, {
    validateName,
    validateEmail,
    validateMessage,
    document: { getElementById: () => form },
    matchMedia: () => ({ matches: true }),
    FormData: class {},
    fetch: async (url) => {
      assert.equal(url, form.action);
      submissions++;
      if (reject) throw new Error("Offline");
      return {
        ok: success,
        json: async () => ({ success, message: "Try again" }),
      };
    },
  });
  return {
    field,
    submit: () => form.listeners.submit({ preventDefault() {} }),
    get submissions() {
      return submissions;
    },
    get focused() {
      return focused;
    },
  };
}

test("validators handle whitespace, required values, and length boundaries", () => {
  for (const validate of [validateName, validateEmail, validateMessage])
    assert.equal(validate("   ").isValid, false);
  assert.equal(validateName(" A ").isValid, false);
  assert.equal(validateName(" Ab ").isValid, true);
  assert.equal(validateName("a".repeat(100)).isValid, true);
  assert.equal(validateName("a".repeat(101)).isValid, false);
  assert.equal(validateEmail(" ada@example.com ").isValid, true);
  assert.equal(validateEmail("ada@example").isValid, false);
  assert.equal(validateMessage("a".repeat(9)).isValid, false);
  assert.equal(validateMessage("a".repeat(10)).isValid, true);
  assert.equal(validateMessage("a".repeat(5000)).isValid, true);
  assert.equal(validateMessage("a".repeat(5001)).isValid, false);
});

test("blur and direct submission reject a one-character name consistently", async () => {
  const form = setup();
  form.field("name").value = "A";
  form.field("name").listeners.blur();
  const error = form.field("name-error").textContent;
  await form.submit();
  assert.equal(form.field("name-error").textContent, error);
  assert.equal(form.field("name").attributes["aria-invalid"], "true");
  assert.equal(form.focused, "name");
  assert.equal(form.submissions, 0);
});

test("submission validates every field and focuses the first invalid field", async () => {
  const form = setup();
  for (const id of ["name", "email", "message"]) form.field(id).value = "";
  await form.submit();
  for (const id of ["name", "email", "message"])
    assert.equal(form.field(id).attributes["aria-invalid"], "true");
  assert.equal(form.focused, "name");
  assert.equal(form.submissions, 0);
});

test("correcting a value clears its error; valid submissions reset the form", async () => {
  const form = setup();
  form.field("name").value = "A";
  await form.submit();
  form.field("name").value = "Ada";
  form.field("name").listeners.blur();
  assert.equal(form.field("name-error").textContent, "");
  assert.equal(form.field("name").attributes["aria-invalid"], "false");
  await form.submit();
  assert.equal(form.submissions, 1);
  assert.equal(form.field("name").value, "");
  assert.equal(
    form.field("success-message").classList.contains("hidden"),
    false,
  );
  assert.equal(form.field("submit-button").disabled, false);
});

for (const options of [{ success: false }, { reject: true }]) {
  test(`failed submissions keep values and restore the submit button: ${JSON.stringify(options)}`, async () => {
    const form = setup(options);
    await form.submit();
    assert.equal(form.field("name").value, "Ada");
    assert.equal(
      form.field("error-message").classList.contains("hidden"),
      false,
    );
    assert.equal(form.field("submit-button").disabled, false);
  });
}

test("missing configuration prevents a network request", async () => {
  const form = setup();
  form.field("access_key").value = "";
  await form.submit();
  assert.equal(form.submissions, 0);
  assert.equal(form.field("error-message").classList.contains("hidden"), false);
});
