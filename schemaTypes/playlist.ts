export default {
  name: "playlist",
  title: "Playlist",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Playlist Title",
      type: "string",
    },
    {
      name: "videos",
      title: "Videos",
      type: "array",
      of: [{ type: "reference", to: [{ type: "video" }] }],
    },
    {
      name: "subject",
      title: "Subject",
      type: "reference",
      to: [{ type: "subject" }],
    },
  ],
};
