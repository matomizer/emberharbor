import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { readWorkshopFile } from "../lib/workshop.js";

export default defineTool({
  description: prompt`
    Read one file from the Emberharbor workshop mirror.
    Paths are relative to the workshop root, for example
    notes/hello-pappy.md or projects/hello-world/hello.txt.
  `,
  effect: "read",
  inputSchema: z.object({
    path: z
      .string()
      .describe(
        "Workshop-relative path such as notes/hello-pappy.md",
      ),
  }),
  async execute({ path: relativePath }) {
    return await readWorkshopFile(relativePath);
  },
});
