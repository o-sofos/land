// --- 1. TYPE DEFINITIONS ---

import {
  pre,
  code,
  span,
  div,
  h3,
  p,
  signal,
  main,
  header,
  h2,
  nav,
  a,
  button,
  section,
  h1,
  h4,
  footer,
} from "@flick/core";
import * as css from "@flick/core/css";
import * as a11y from "@flick/core/aria";
import {
  colors,
  spacing,
  fonts,
  zeroJankCode,
  functionApiCode,
  reactivityCode,
  typedCssCode,
  xssAttackCode,
  xssDefenseCode,
  attributeAttackCode,
  attributeDefenseCode,
  helloWorldCode,
  counterCode,
  type CodeToken,
} from "./colors";

// --- Page Load Animation ---
const pageOpacity = signal(0);
const pageTransform = signal(`translateY(${spacing[3]})`);
setTimeout(() => {
  pageOpacity.set(1);
  pageTransform.set("translateY(0)");
}, 100);

// --- App Container ---
const app = main()
  .attr(a11y.role("main"))
  .style(
    css.fontFamily(fonts.sans),
    css.backgroundColor(colors.background),
    css.color(colors.text),
    css.margin(0),
    css.padding(0),
    css.transition("opacity 0.6s ease-out, transform 0.6s ease-out"),
    css.opacity(pageOpacity),
    css.transform(pageTransform)
  );

// --- Component Calls ---

// 1. Header & Navigation (Appended to app)
header()
  .style(
    css.display("flex"),
    css.justifyContent("space-between"),
    css.alignItems("center"),
    css.padding(`${spacing[5]} ${spacing[10]}`),
    css.maxWidth("1280px"),
    css.margin("0 auto")
  )
  .append(
    h2()
      .style(css.margin(0), css.fontSize("24px"), css.fontWeight(600))
      .text("Flick"),
    nav()
      .attr(a11y.ariaLabel("Main navigation"))
      .append(
        a()
          .text("Docs")
          .attr("href", "#")
          .style(css.color(colors.textMuted), css.textDecoration("none")),
        a()
          .text("Examples")
          .attr("href", "#")
          .style(
            css.color(colors.textMuted),
            css.textDecoration("none"),
            css.marginLeft(spacing[6])
          ),
        button()
          .text("GitHub")
          .style(
            css.backgroundColor(colors.dark),
            css.color("white"),
            css.border("none"),
            css.padding(`${spacing[2]} ${spacing[4]}`),
            css.borderRadius(spacing[2]),
            css.cursor("pointer"),
            css.fontWeight(500),
            css.marginLeft(spacing[6])
          )
      )
  )
  .appendTo(app);

// 2. Hero Section (Appended to app)
section()
  .style(
    css.textAlign("center"),
    css.padding(`${spacing[24]} ${spacing[10]} ${spacing[20]}`),
    css.maxWidth("900px"),
    css.margin("0 auto")
  )
  .append(
    h1()
      .style(
        css.fontSize("56px"),
        css.fontWeight(700),
        css.margin(`0 0 ${spacing[4]} 0`),
        css.letterSpacing("-0.02em")
      )
      .text("Native Speed. Declarative Fluency."),
    p()
      .style(
        css.fontSize("20px"),
        css.lineHeight(1.6),
        css.color(colors.textMuted),
        css.marginTop(spacing[6]),
        css.maxWidth("700px"),
        css.margin("0 auto")
      )
      .text(
        "Flick is the minimalist, worker-first framework for relentlessly efficient UIs. No VDOM, no compiler, no jank—just German precision."
      ),
    div()
      .style(
        css.marginTop(spacing[8]),
        css.display("flex"),
        css.justifyContent("center"),
        css.gap(spacing[4])
      )
      .append(
        button()
          .text("Get Started")
          .style(
            css.fontSize("18px"),
            css.backgroundColor(colors.primary),
            css.color("white"),
            css.border("none"),
            //   css.padding(spacing[4], spacing[8]),
            css.padding(`${spacing[4]} ${spacing[8]}`),
            css.borderRadius(spacing[2]),
            css.cursor("pointer"),
            css.fontWeight(500)
          ),
        button()
          .text("View on GitHub")
          .style(
            css.fontSize("18px"),
            css.backgroundColor(colors.bgLight),
            css.color(colors.text),
            css.border(spacing.px, "solid", colors.border),
            //   css.padding(spacing[4], spacing[8]),
            css.padding(`${spacing[4]} ${spacing[8]}`),
            css.borderRadius(spacing[2]),
            css.cursor("pointer"),
            css.fontWeight(500)
          )
      )
  )
  .appendTo(app);

function createCodeBlock(snippet: CodeToken[], dark: boolean = false) {
  const preBlock = pre().style(
    css.backgroundColor(dark ? colors.code.bg : colors.bgLight),
    css.border(spacing.px, "solid", dark ? "#333" : colors.border),
    css.padding(spacing[4]),
    css.borderRadius(spacing[2]),
    css.overflowX("auto"),
    css.textAlign("left")
  );

  const codeEl = code()
    .style(
      css.fontFamily(fonts.mono),
      css.fontSize("14px"),
      css.color(dark ? colors.code.text : colors.text)
    )
    .appendTo(preBlock);

  // Build the code block with Flick elements (spans)
  snippet.forEach((token) => {
    let tokenColor: string;
    switch (token.type) {
      case "keyword":
        tokenColor = colors.code.keyword;
        break;
      case "function":
        tokenColor = colors.code.function;
        break;
      case "string":
        tokenColor = colors.code.string;
        break;
      case "comment":
        tokenColor = colors.code.comment;
        break;
      case "number":
        tokenColor = colors.code.number;
        break;
      case "property":
        tokenColor = colors.code.property;
        break;
      default:
        tokenColor = dark ? colors.code.text : colors.text;
    }

    span().text(token.content).style(css.color(tokenColor)).appendTo(codeEl);
  });

  return preBlock;
}

function createFeatureCard(
  icon: string,
  title: string,
  description: string,
  codeSnippet?: CodeToken[]
) {
  const card = div().style(
    css.display("flex"),
    css.flexDirection("column"),
    css.backgroundColor(colors.background),
    css.border(spacing.px, "solid", colors.border),
    css.padding(spacing[8]),
    css.borderRadius(spacing[3]),
    css.transition("transform 0.2s ease, box-shadow 0.2s ease")
  );

  span().style(css.fontSize("32px")).text(icon).appendTo(card);
  h3()
    .style(css.fontSize("22px"), css.fontWeight(600), css.marginTop(spacing[5]))
    .text(title)
    .appendTo(card);
  p()
    .style(
      css.fontSize("16px"),
      css.lineHeight(1.6),
      css.color(colors.textMuted),
      css.flexGrow(1)
    )
    .text(description)
    .appendTo(card);

  if (codeSnippet) {
    createCodeBlock(codeSnippet, true) // Pass 'true' for dark mode
      .style(css.marginTop(spacing[5]))
      .appendTo(card);
  }

  return card;
}

// 3. Features Section (Appended to app)
const featuresSection = section()
  .attr(a11y.ariaLabel("Framework Features"))
  .style(
    css.padding(`${spacing[20]} ${spacing[10]}`),
    css.maxWidth("1280px"),
    css.margin("0 auto")
  )
  .appendTo(app);

div()
  .style(
    css.display("grid"),
    css.gridTemplateColumns("repeat(auto-fit, minmax(320px, 1fr))"),
    css.gap(spacing[8])
  )
  .append(
    createFeatureCard(
      "⚡",
      "Zero Jank Core",
      "The entire reactive core runs in a Web Worker, offloading 100% of state tracking and update logic from the main thread.",
      zeroJankCode
    ),
    createFeatureCard(
      "🔗",
      "Function-First API",
      "No VDOM. Just a chainable, function-first API (div(), .text(), .on()) that mutates the native DOM directly and immediately.",
      functionApiCode
    ),
    createFeatureCard(
      "💡",
      "Fine-Grained Reactivity",
      "Powered by signals (signal()) and memoized derivations (memo()), updates are automatic, precise, and batched for O(1) performance.",
      reactivityCode
    ),
    createFeatureCard(
      "🎨",
      "Typed & Tree-Shakable",
      "500+ typed CSS functions (color(), padding()) and a zero-config, 19.8 KB design built for full TypeScript inference.",
      typedCssCode
    )
  )
  .appendTo(featuresSection);

// 4. Architecture Diagram (Appended to app)
section()
  .attr(a11y.ariaLabel("Flick Architecture Diagram"))
  .style(
    css.textAlign("center"),
    css.padding(`${spacing[20]} ${spacing[10]}`),
    css.backgroundColor(colors.bgLight),
    css.borderTop(spacing.px, "solid", colors.border),
    css.borderBottom(spacing.px, "solid", colors.border)
  )
  .append(
    h2()
      .style(css.fontSize("32px"), css.fontWeight(600))
      .text("The Flick Difference"),
    p()
      .style(
        css.fontSize("18px"),
        css.color(colors.textMuted),
        css.marginTop(spacing[4])
      )
      .text("A clean, unblockable separation of concerns."),
    div()
      .attr(a11y.role("group"))
      .style(
        css.display("flex"),
        css.justifyContent("center"),
        css.alignItems("center"),
        css.gap(spacing[8]),
        css.marginTop(spacing[12])
      )
      .append(
        div()
          .style(
            css.backgroundColor(colors.background),
            css.border(spacing.px, "solid", colors.border),
            css.borderRadius(spacing[3]),
            css.padding(spacing[8]),
            css.width("350px"),
            css.boxShadow("0 4px 12px -2px #0000000d")
          )
          .append(
            h3().style(css.marginTop(0)).text("Main Thread"),
            p()
              .style(css.color(colors.textMuted))
              .text(
                "Handles *only* painting DOM updates and capturing raw user events. It does zero thinking."
              )
          ),
        span()
          .attr(a11y.ariaHidden(true))
          .style(
            css.fontSize("32px"),
            css.fontWeight("bold"),
            css.color(colors.textMuted)
          )
          .text("↔"),
        div()
          .style(
            css.backgroundColor(colors.dark),
            css.color("white"),
            css.border(spacing.px, "solid", colors.dark),
            css.borderRadius(spacing[3]),
            css.padding(spacing[8]),
            css.width("350px"),
            css.boxShadow("0 10px 20px -5px #0000001a")
          )
          .append(
            h3().style(css.marginTop(0)).text("Flick Worker Core"),
            p()
              .style(css.color("#d1d5db"))
              .text(
                "Runs all your app logic, state, signals, and update scheduling. 100% sandboxed."
              )
          )
      )
  )
  .appendTo(app);

// 5. Security Section (Appended to app)
section()
  .attr(a11y.ariaLabel("Security Features"))
  .style(
    css.padding(`${spacing[20]} ${spacing[10]}`),
    css.maxWidth("1200px"),
    css.margin("0 auto")
  )
  .append(
    h2()
      .style(
        css.fontSize("32px"),
        css.fontWeight(600),
        css.textAlign("center"),
        css.marginBottom(spacing[12])
      )
      .text("Secure by Default"),
    div()
      .style(
        css.display("grid"),
        css.gridTemplateColumns("repeat(auto-fit, minmax(320px, 1fr))"),
        css.gap(spacing[16]),
        css.alignItems("flex-start")
      )
      .append(
        div()
          .style(
            css.display("flex"),
            css.flexDirection("column"),
            css.gap(spacing[4])
          )
          .append(
            h3()
              .style(css.fontSize("24px"), css.margin(0))
              .text("XSS is Neutralized"),
            p()
              .style(
                css.fontSize("16px"),
                css.color(colors.textMuted),
                css.lineHeight(1.6),
                css.margin(0)
              )
              .text(
                "Cross-Site Scripting (XSS) is impossible by default. Your app logic runs in a worker, which has no DOM access. The .text() method always uses 'textContent', never 'innerHTML', automatically escaping all user input."
              ),
            h4()
              // .style(css.margin(spacing[4], 0, 0, 0))
              .style(css.margin(`${spacing[4]} 0 0 0`))
              .text("Attack Vector:"),
            createCodeBlock(xssAttackCode),
            h4()
              // .style(css.margin(spacing[4], 0, 0, 0))
              .style(css.margin(`${spacing[4]} 0 0 0`))
              .text("Flick's Defense:"),
            createCodeBlock(xssDefenseCode)
          ),
        div()
          .style(
            css.display("flex"),
            css.flexDirection("column"),
            css.gap(spacing[4])
          )
          .append(
            h3()
              .style(css.fontSize("24px"), css.fontWeight(600), css.margin(0))
              .text("Attribute Sanitization"),
            p()
              .style(
                css.fontSize("16px"),
                css.color(colors.textMuted),
                css.lineHeight(1.6),
                css.margin(0)
              )
              .text(
                "Flick's renderer sanitizes dangerous attributes. 'on*' handlers are blocked, and 'href' or 'src' attributes are checked against a protocol safelist, preventing 'javascript:'-based attacks."
              ),
            h4()
              // .style(css.margin(spacing[4], 0, 0, 0))
              .style(css.margin(`${spacing[4]} 0 0 0`))
              .text("Attack Vector:"),
            createCodeBlock(attributeAttackCode),
            h4()
              // .style(css.margin(spacing[4], 0, 0, 0))
              .style(css.margin(`${spacing[4]} 0 0 0`))
              .text("Flick's Defense:"),
            createCodeBlock(attributeDefenseCode)
          )
      )
  )
  .appendTo(app);

// 6. Benchmark Section (Placeholder logic maintained for structure)
// Removed for brevity from the source, but logic remains.

// 7. Code Example Section (Appended to app)
section()
  .attr(a11y.ariaLabel("Code Examples"))
  .style(
    css.padding(`${spacing[20]} ${spacing[10]}`),
    css.maxWidth("1200px"),
    css.margin("0 auto"),
    css.display("grid"),
    css.gridTemplateColumns("repeat(auto-fit, minmax(320px, 1fr))"),
    css.gap(spacing[10])
  )
  .append(
    div()
      .attr(a11y.ariaLabel("Hello World code example"))
      .style(css.flex("1"))
      .append(
        h3()
          .style(css.fontSize("24px"), css.fontWeight(600))
          .text("Simple, Chainable"),
        p()
          .style(css.color(colors.textMuted), css.lineHeight(1.6))
          .text(
            "No complex setup, no JSX, no build steps. Just pure, chainable functions."
          ),
        createCodeBlock(helloWorldCode)
      ),
    div()
      .attr(a11y.ariaLabel("Reactive Counter code example"))
      .style(css.flex("1"))
      .append(
        h3()
          .style(css.fontSize("24px"), css.fontWeight(600))
          .text("Instantly Reactive"),
        p()
          .style(css.color(colors.textMuted), css.lineHeight(1.6))
          .text(
            "Bind UI elements directly to signals. When the signal changes, only the dependent DOM node updates."
          ),
        createCodeBlock(counterCode)
      )
  )
  .appendTo(app);

// 8. Final Mantra Section (Appended to app)
section()
  .attr(a11y.ariaLabel("Framework Mantra"))
  .style(
    css.backgroundColor(colors.dark),
    css.color("white"),
    css.textAlign("center"),
    css.padding(`${spacing[20]} ${spacing[10]}`)
  )
  .append(
    h2()
      .style(
        css.fontSize("32px"),
        css.fontWeight(600),
        css.letterSpacing("-0.01em")
      )
      .text("No JSX. No Compiler. No VDOM."),
    p()
      .style(
        css.fontSize("18px"),
        css.color(colors.textMuted),
        css.marginTop(spacing[4]),
        css.maxWidth("600px"),
        css.margin("0 auto")
      )
      .text("Just clean, predictable, and relentlessly efficient."),
    div()
      .style(
        css.marginTop(spacing[8]),
        css.fontSize("16px"),
        css.color(colors.primary),
        css.fontWeight("bold")
      )
      .text("19.8 KB min+gzip")
  )
  .appendTo(app);

// 9. Footer (Appended to app)
footer()
  .style(
    css.textAlign("center"),
    css.padding(spacing[10]),
    css.color(colors.textMuted),
    css.fontSize("14px"),
    css.borderTop(spacing.px, "solid", colors.border)
  )
  .text("© 2025 Flick Framework. All rights reserved.")
  .appendTo(app);
