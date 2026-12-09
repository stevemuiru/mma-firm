import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendEnquiryEmail(data) {
  const { fullName, email, phone, organization, practiceArea, matterDescription } = data

  
  const cleanName = fullName.replace(/[\r\n]+/g, ' ').trim()

  await transporter.sendMail({
    from: `"MMA Website" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    replyTo: email,
    subject: `New enquiry from ${cleanName}`,
    text: [
      `Name: ${cleanName}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Organisation: ${organization || 'Not provided'}`,
      `Area of law: ${practiceArea || 'Not specified'}`,
      '',
      'Matter:',
      matterDescription,
    ].join('\n'),
  })
}