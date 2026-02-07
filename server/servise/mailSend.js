require("dotenv").config();
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

class EmailSend {
  constructor() {
    this.fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  }

  async send(dataESend) {
    const { orderId, items } = dataESend;
    const total = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    const card = items
      .map(
        (item) => `
      <div style="padding: 15px 0; border-bottom: 1px solid #eee;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div style="flex: 1;">
            <div style="font-weight: 400; margin-bottom: 10px;">${item.name}</div>
           <div style="color: #666; font-size: 15px; line-height: 1.6;">
              ${item.color ? `<div>Цвет: ${item.color}</div>` : ""}
              ${item.pattern ? `<div>Узор: ${item.pattern}</div>` : ""}
              ${item.picture ? `<div>Картинка: ${item.picture}</div>` : ""}
           </div>
          </div>
          <div style="text-align: right; margin-left: 20px;">
            <div style="color: #666; font-size: 15px; margin-bottom: 5px;">
              ${item.price} ₽ × ${item.quantity}
            </div>
            <div style="font-weight: 600; font-size: 20px; color: #333;">
              ${item.price * item.quantity} ₽
            </div>
          </div>
        </div>
      </div>
    `,
      )
      .join("");

    const data = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden;">
          
          <div style="background: #764ba2; padding: 20px; color: white;">
            <h2 style="margin: 0;">Заказ №00021${orderId}</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Custom Socks</p>
          </div>
          
          <div style="padding: 25px;">
            
            ${card}
            
            <div style="margin-top: 20px; padding: 15px; background: #f9f9f9; border-radius: 6px;">
              <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 600;">
                <div>Итого:</div>
                <div>${total} ₽</div>
              </div>
            </div>
            
            <p style="margin-top: 20px; text-align: center; color: #666;">
              Спасибо за покупку!
            </p>
            
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      const response = await resend.emails.send({
        from: this.fromEmail,
        to: this.fromEmail,
        subject: `Поступил заказ №00021${orderId}`,
        html: data,
      });
      return response;
    } catch (error) {
      console.error("Ошибка отправки email ", error);
      throw error;
    }
  }
}

module.exports = new EmailSend();
