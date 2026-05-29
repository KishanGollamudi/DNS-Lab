# EmailJS Setup Guide

The contact form uses EmailJS to send emails directly from the browser without a backend.

## Setup Steps (5 minutes)

### 1. Create EmailJS Account
- Go to https://www.emailjs.com/
- Sign up for free (100 emails/month)

### 2. Add Email Service
- Dashboard → Email Services → Add New Service
- Choose **Gmail** (or your preferred provider)
- Click "Connect Account" and authorize
- Note the **Service ID** (e.g., `service_abc123`)

### 3. Create Email Template
- Dashboard → Email Templates → Create New Template
- Template Name: `Portfolio Contact Form`
- Subject: `New message from {{from_name}}`
- Content:
  ```
  You have a new message from your portfolio!

  Name: {{from_name}}
  Email: {{from_email}}

  Message:
  {{message}}
  ```
- Note the **Template ID** (e.g., `template_xyz789`)

### 4. Get Public Key
- Dashboard → Account → General
- Copy your **Public Key** (e.g., `user_AbC123XyZ`)

### 5. Update Contact.tsx
Open `src/components/Contact.tsx` and replace these lines (around line 38-42):

```typescript
await emailjs.send(
  'YOUR_SERVICE_ID',      // Replace with your Service ID
  'YOUR_TEMPLATE_ID',     // Replace with your Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
    to_email: 'gnmskishan@gmail.com',
  },
  'YOUR_PUBLIC_KEY'       // Replace with your Public Key
)
```

Example after replacement:
```typescript
await emailjs.send(
  'service_abc123',
  'template_xyz789',
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
    to_email: 'gnmskishan@gmail.com',
  },
  'user_AbC123XyZ'
)
```

### 6. Test It
```bash
npm install
npm run dev
```

- Fill out the contact form
- Click "Send Message"
- Check your Gmail inbox

## Troubleshooting

**"Failed to send" error:**
- Check your Service ID, Template ID, and Public Key are correct
- Make sure you authorized Gmail in EmailJS dashboard
- Check browser console for detailed error

**Not receiving emails:**
- Check spam folder
- Verify the template's "To Email" is set to `{{to_email}}`
- Test sending from EmailJS dashboard first

**Rate limit:**
- Free tier: 100 emails/month
- Upgrade if you need more

## Security Note
The Public Key is safe to expose in client-side code — it's designed for browser use.
