import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "Pappy loads the workshop overview for a home question.",
  async test(t) {
    await t.send("What is in my Emberharbor workshop?");
    t.succeeded();
    t.calledTool("workshop_overview");
  },
});
