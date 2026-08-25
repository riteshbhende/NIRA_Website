const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { Resend } = require("resend");
const cors = require("cors")({ origin: true });

const axios = require("axios");

admin.initializeApp();
const db = admin.firestore();

/**
 * Cloud Function to securely send contact emails using Resend.
 * Includes reCAPTCHA v3 verification and rate limiting.
 */
exports.sendContactEmail = functions.runWith({
  secrets: ["RESEND_API_KEY", "RECAPTCHA_SECRET_KEY"],
  memory: "256MB"
}).https.onRequest((req, res) => {
  return cors(req, res, async () => {
    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method Not do it this  Allowed" });
    }

    const { name, email, subject, message, recaptchaToken, attachment } = req.body;
    const clientIp = req.headers["x-forwarded-for"] || req.connection.remoteAddress;

    // 1. reCAPTCHA Verification
    if (!recaptchaToken) {
      return res.status(400).json({ message: "reCAPTCHA token is required" });
    }

    try {
      const recaptchaResponse = await axios.post(
        `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`
      );

      if (!recaptchaResponse.data.success || recaptchaResponse.data.score < 0.5) {
        console.warn("reCAPTCHA failed:", recaptchaResponse.data);
        return res.status(403).json({ message: "reCAPTCHA verification failed" });
      }
    } catch (error) {
      console.error("reCAPTCHA Error:", error);
      return res.status(500).json({ message: "Security verification unavailable" });
    }

    // 2. Rate Limiting (IP-Based & Global)
    const now = Date.now();
    const oneMinute = 60 * 1000;

    try {
      const ipRef = db.collection("rate_limits").doc(`ip_${clientIp.replace(/\./g, "_")}`);
      const globalRef = db.collection("rate_limits").doc("global");

      await db.runTransaction(async (t) => {
        const ipDoc = await t.get(ipRef);
        const globalDoc = await t.get(globalRef);

        const ipData = ipDoc.data() || { count: 0, lastRequest: 0 };
        const globalData = globalDoc.data() || { count: 0, lastRequest: 0 };

        if (now - ipData.lastRequest > oneMinute) ipData.count = 0;
        if (now - globalData.lastRequest > oneMinute) globalData.count = 0;

        if (ipData.count >= 5) throw new Error("RATE_LIMIT_IP");
        if (globalData.count >= 50) throw new Error("RATE_LIMIT_GLOBAL");

        t.set(ipRef, { count: ipData.count + 1, lastRequest: now });
        t.set(globalRef, { count: globalData.count + 1, lastRequest: now });
      });
    } catch (error) {
      if (error.message === "RATE_LIMIT_IP") return res.status(429).json({ message: "Wait a minute." });
    }

    // 3. Mandatory Field Validation
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    try {
      const resend = new Resend(process.env.RESEND_API_KEY);

      const emailOptions = {
        from: "NIRA Contact <onboarding@resend.dev>",
        to: ["jagdishbabalsure89@gmail.com"],
        reply_to: email,
        subject: `New Inquiry: ${subject || "No Subject"}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2>New Inquiry Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject || "No Subject"}</p>
            <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 20px;">
              <p><strong>Details/Message:</strong></p>
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;" />
            <p style="font-size: 12px; color: #666;">Security verified by reCAPTCHA v3.</p>
          </div>
        `,
      };

      // Add attachment if provided
      if (attachment && attachment.content && attachment.filename) {
        emailOptions.attachments = [
          {
            filename: attachment.filename,
            content: Buffer.from(attachment.content, "base64"),
          },
        ];
      }

      await resend.emails.send(emailOptions);
      return res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
      console.error("Resend Error:", error);
      return res.status(500).json({ message: "Error sending email" });
    }
  });
});
