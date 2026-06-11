export default {
  name: "topic",
  title: "Topic",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Topic Name",
      type: "string",
    },
    {
      name: "subject",
      title: "Subject",
      type: "reference",
      to: [{ type: "subject" }],
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
  ],
};
