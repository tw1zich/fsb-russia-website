import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-fe473f29/health", (c) => {
  return c.json({ status: "ok" });
});

// Send contact form submissions to email
app.post("/make-server-fe473f29/send-contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, category, message } = body;

    if (!message) {
      return c.json({ error: "Сообщение обязательно" }, 400);
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.log("Error: RESEND_API_KEY not set");
      return c.json({ error: "Email сервис не настроен" }, 500);
    }

    // Определение категории на русском
    const categoryMap: Record<string, string> = {
      tip: "Сообщить информацию",
      terrorism: "Терроризм",
      espionage: "Шпионаж",
      cybercrime: "Киберпреступность",
      extremism: "Экстремизм",
      corruption: "Коррупция",
      other: "Другое",
    };

    // Отправка email через Resend API
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "FSB Website <onboarding@resend.dev>",
        to: "tw1zich@gmail.com",
        subject: `[ФСБ] Новое обращение: ${categoryMap[category] || category}`,
        html: `
          <h2>Новое обращение с сайта ФСБ</h2>
          <p><strong>Категория:</strong> ${categoryMap[category] || category}</p>
          <p><strong>Имя:</strong> ${name || "Анонимно"}</p>
          <p><strong>Email:</strong> ${email || "Не указан"}</p>
          <h3>Сообщение:</h3>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.log("Resend API error:", result);
      return c.json({ error: "Ошибка отправки email", details: result }, 500);
    }

    console.log("Email sent successfully:", result);

    // Также сохраняем обращение в KV store для истории
    const submissionId = `contact_${Date.now()}`;
    await kv.set(submissionId, {
      name: name || "Анонимно",
      email: email || "Не указан",
      category,
      message,
      timestamp: new Date().toISOString(),
    });

    return c.json({ success: true, message: "Обращение успешно отправлено" });
  } catch (error) {
    console.log("Error in send-contact endpoint:", error);
    return c.json({ error: "Произошла ошибка при отправке обращения", details: String(error) }, 500);
  }
});

// Get all contact submissions
app.get("/make-server-fe473f29/get-contacts", async (c) => {
  try {
    const contacts = await kv.getByPrefix("contact_");
    
    // Сортируем по времени (новые первыми)
    const sorted = contacts.sort((a: any, b: any) => {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
    
    return c.json({ success: true, data: sorted });
  } catch (error) {
    console.log("Error getting contacts:", error);
    return c.json({ error: "Ошибка получения обращений", details: String(error) }, 500);
  }
});

// Get contacts statistics
app.get("/make-server-fe473f29/stats", async (c) => {
  try {
    const allContacts = await kv.getByPrefix("contact_");
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayContacts = allContacts.filter((contact: any) => {
      const contactDate = new Date(contact.timestamp);
      return contactDate >= today;
    });

    const categoryCount: Record<string, number> = {};
    allContacts.forEach((contact: any) => {
      categoryCount[contact.category] = (categoryCount[contact.category] || 0) + 1;
    });

    return c.json({
      total: allContacts.length,
      today: todayContacts.length,
      byCategory: categoryCount,
    });
  } catch (error) {
    console.log("Error getting stats:", error);
    return c.json({ error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);