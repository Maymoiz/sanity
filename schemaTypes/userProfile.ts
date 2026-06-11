export default {
  name: "userProfile",
  title: "User Profile",
  type: "document",
  fields: [
    {
      name: "uid",
      title: "Firebase UID",
      type: "string",
    },
    {
      name: "name",
      title: "Name",
      type: "string",
    },
    {
      name: "grade",
      title: "Grade",
      type: "string",
    },
    {
      name: "weakAreas",
      title: "Weak Areas",
      type: "array",
      of: [{ type: "reference", to: [{ type: "topic" }] }],
    },
    {
      name: "recommendedVideos",
      title: "Recommended Videos",
      type: "array",
      of: [{ type: "reference", to: [{ type: "video" }] }],
    },
  ],
};
