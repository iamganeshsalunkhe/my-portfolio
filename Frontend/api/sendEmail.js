import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req,res) {
    if (req.method !== 'POST') {
        return res.status(400).json({
            error: "Method not allowed!!"
        });
    }

        const { name, email, message } = req.body;


        try {
            await resend.emails.send({
              from: "Portfolio <portfolio@updates.ganeshsalunkhe.in>",
              to: "iamganeshsalunkhe@gmail.com",
              subject: `New Message from ${name}`,
              text: `You received a message from ${email}\n\n${message}`,
            });
            res.status(200).json({success:true})
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
}
