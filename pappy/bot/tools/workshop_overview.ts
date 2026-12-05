import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import { workshopOverview } from "../lib/workshop.js";

export default defineTool({
  description: prompt`
    Show Pappy's Emberharbor workshop home: the public URL, folder layout,
    and current projects and notes. Call this when the user asks where
    work lives, what is in the workshop, or how the home is organized.
  `,
  effect: "read",
  async execute() {
    return await workshopOverview();
  },
});
