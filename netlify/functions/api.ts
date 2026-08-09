export default async () => {
  return new Response(
    JSON.stringify({
      message: "StoryFrame Studios API is connected to Netlify."
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
};
