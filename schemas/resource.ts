export default {
  name: "resource",
  title: "Resource",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "fileUrl",
      title: "File URL",
      type: "url",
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
  ],
};
