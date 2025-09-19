const nodemailer = require("nodemailer");

async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "your_email@gmail.com",
      pass: "your_app_password"
    }
  });

  let info = await transporter.sendMail({
    from: '"NodeJS Test" <your_email@gmail.com>',
    to: "recipient_email@gmail.com",
    subject: "Hello from Node.js",
    text: "This is a test email sent from Node.js",
    html: "<b>This is a test email sent from Node.js</b>"
  });

  console.log("Message sent: %s", info.messageId);
}

sendEmail().catch(console.error);
