export default {
  name: "video",
  title: "Video",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "youtubeId",
      title: "YouTube Video ID",
      type: "string",
    },
    {
      name: "subject",
      title: "Subject",
      type: "reference",
      to: [{ type: "subject" }],
    },
    {
      name: "topic",
      title: "Topic",
      type: "reference",
      to: [{ type: "topic" }],
    },
    {
      name: "thumbnail",
      title: "Thumbnail URL",
      type: "url",
    },
    {
      name: "duration",
      title: "Duration (seconds)",
      type: "number",
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
    },
  ],
};
