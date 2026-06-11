import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
 import subject from "./schemas/subject";
 import topic from "./schemas/topic";
 import video from "./schemas/video";
 import userProfile from "./schemas/userProfile";
 import playlist from "./schemas/playlist";
import resource from "./schemas/resource";

export default defineConfig({
  name: "default",
  title: "Studyflow AI",

  projectId: "<YOUR_PROJECT_ID>",
  dataset: "production",

  plugins: [structureTool(), visionTool()],

  schema: {
    types: [],
  },
});
