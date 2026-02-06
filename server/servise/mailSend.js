require("dotenv").config();
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

class EmailSend {
  constructor() {
    this.fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  }

  
  async send(orderId) {
    try {
      const response = await resend.emails.send({
        from: this.fromEmail,
        to: this.fromEmail,
        subject: `Поступил заказ №000${orderId}`,
        html: `
          <div>
            <h1>Внимание! Покупка.. </h1>
            <p>Custom Socks, пора идти работать</p>
          </div>
        `,
      });
      console.log(`Письмо отправлено, заказ №000${orderId}`)
      return response;
    } catch (error) {
      console.error("Ошибка отправки email ", error);
      throw error;
    }
  }
}

module.exports = new EmailSend();



