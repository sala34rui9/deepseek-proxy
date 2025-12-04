export default {
  async fetch(request, env) {
    const url = "https://api.deepseek.com/v1/chat/completions";

    const body = await request.json();

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    return response;
  }
};
