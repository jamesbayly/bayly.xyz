// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import { satteri } from "@astrojs/markdown-satteri"
import sitemap from "@astrojs/sitemap"
import { defineHastPlugin } from "satteri"

const imageFigure = defineHastPlugin({
  name: "image-figure",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const caption =
        typeof node.properties?.alt === "string"
          ? node.properties.alt.trim()
          : ""
      if (!caption) return

      /** @type {import("hast").Element} */
      const figure = {
        type: "element",
        tagName: "figure",
        properties: { className: ["essay-figure"] },
        children: [
          {
            type: "element",
            tagName: "img",
            properties: node.properties,
            children: [],
          },
          {
            type: "element",
            tagName: "figcaption",
            properties: {},
            children: [{ type: "text", value: caption }],
          },
        ],
      }

      const parent = ctx.parent(node)
      if (parent && parent.type === "element" && parent.tagName === "p") {
        ctx.replaceNode(parent, figure)
        return
      }

      ctx.replaceNode(node, figure)
    },
  },
})

// https://astro.build/config
export default defineConfig({
  site: "https://bayly.xyz",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !["/ai-change-assurance", "/one-good-call"].includes(new URL(page).pathname.replace(/\/$/, "")),
    }),
  ],
  markdown: {
    processor: satteri({
      hastPlugins: [imageFigure],
    }),
  },
})
