/* Compatibility route for the uploaded AI Studio assistant frontend.
   Keeps the existing, more capable A+7.2 tutor backend as the single source
   of truth (website knowledge, image support, rate limiting and model fallback).
   This endpoint accepts the older { question, slideTitle, slideGroup,
   slideContext, history } request format and returns { reply }. */

const tutorHandler = require("./tutor");

module.exports = async function assistantCompatibilityHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const body = typeof req.body === "string"
      ? JSON.parse(req.body || "{}")
      : (req.body || {});

    const question = String(body.question || "").trim();
    if (!question) {
      return res.status(400).json({ error: "Please enter a question." });
    }

    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    const messages = history
      .filter(item => item && typeof item.text === "string" && item.text.trim())
      .map(item => ({
        role: item.role === "model" || item.role === "assistant" ? "assistant" : "user",
        content: item.text.slice(0, 3000)
      }));

    if (!messages.length || messages[messages.length - 1].role !== "user" ||
        messages[messages.length - 1].content !== question) {
      messages.push({ role: "user", content: question.slice(0, 3000) });
    }

    const normalizedRequest = {
      method: "POST",
      headers: req.headers || {},
      body: {
        messages: messages.slice(-10),
        lessonContext: {
          section: String(body.slideGroup || "Unit 5").slice(0, 120),
          title: String(body.slideTitle || "Current slide").slice(0, 200),
          content: String(body.slideContext || "").slice(0, 3800)
        }
      }
    };

    // Reuse the existing tutor handler without making an extra network request.
    const proxyResponse = {
      statusCode: 200,
      payload: null,
      setHeader() {},
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(payload) {
        this.payload = payload;
        return this;
      }
    };

    await tutorHandler(normalizedRequest, proxyResponse);

    const result = proxyResponse.payload || {
      error: "A⁺7.2 could not complete the request."
    };
    const responseBody = result.answer
      ? { ...result, reply: result.answer }
      : result;

    return res.status(proxyResponse.statusCode).json(responseBody);
  } catch (error) {
    console.error("A+7.2 compatibility route error:", error && error.name ? error.name : "unknown");
    return res.status(400).json({ error: "The assistant request could not be processed. Please try again." });
  }
};
