const nodemailer = require("nodemailer");

async function sendTestEmail(toEmail, appointmentDetails, patientName) {
  try {
    // 1. Create a test account
    let testAccount = await nodemailer.createTestAccount();

    // 2. Create a transporter
    let transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    // 3. Send the email with HTML content
    let info = await transporter.sendMail({
      from: '"Smart Clinic" <noreply@smartclinic.com>',
      to: toEmail,
      subject: "Appointment Confirmation - Smart Clinic",
      html: `
        <div style="font-family: Arial, sans-serif; line-height:1.5; color:#333;">
          <h2 style="color:#4CAF50;">Appointment Confirmed!</h2>
          <p>Hello ${patientName},</p>
          <p>Your appointment with <strong>Dr. ${appointmentDetails.doctor}</strong> has been successfully booked.</p>
          <table style="border-collapse: collapse; width: 100%; margin-top: 10px;">
            <tr>
              <td style="padding: 5px; border: 1px solid #ddd;"><strong>Date</strong></td>
              <td style="padding: 5px; border: 1px solid #ddd;">${appointmentDetails.date}</td>
            </tr>
            <tr>
              <td style="padding: 5px; border: 1px solid #ddd;"><strong>Time</strong></td>
              <td style="padding: 5px; border: 1px solid #ddd;">${appointmentDetails.time}</td>
            </tr>
            <tr>
              <td style="padding: 5px; border: 1px solid #ddd;"><strong>Token Number</strong></td>
              <td style="padding: 5px; border: 1px solid #ddd;">${appointmentDetails.token}</td>
            </tr>
          </table>
          <p style="margin-top: 15px;">Thank you for choosing <strong>Smart Clinic</strong>!</p>
        </div>
      `,
    });

    console.log("Email preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error sending test email:", err);
  }
}

module.exports = sendTestEmail;
