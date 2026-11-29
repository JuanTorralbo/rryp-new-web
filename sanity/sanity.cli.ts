import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_PROJECT_ID || "REPLACE_WITH_SANITY_PROJECT_ID",
    dataset: process.env.SANITY_DATASET || "production",
  },
  studioHost: "rryp-global",
});
