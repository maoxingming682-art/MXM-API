Deno.serve(async (req: Request) => {
    const url = new URL(req.url);
    url.host = "api.openai.com";
    url.protocol = "https:";
    url.port = "";

    const newReq = new Request(url.toString(), {
      method: req.method,
      headers: req.headers,
      body: req.body,
      redirect: "follow",
    });

    const response = await fetch(newReq);
    const newRes = new Response(response.body, response);
    newRes.headers.set("Access-Control-Allow-Origin", "*");
    newRes.headers.set("Access-Control-Allow-Methods", "*");
    newRes.headers.set("Access-Control-Allow-Headers", "*");

    return newRes;
  });