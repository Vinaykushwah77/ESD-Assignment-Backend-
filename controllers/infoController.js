export const getAllAnswers = (req, res) => {
  const answers = [
    {
      question: 'How to add captcha on website form?',
      answer: 'Use Google reCAPTCHA, register site, get site & secret key, integrate in HTML form and verify on backend.'
    },
    {
      question: 'How to fix email if not coming from website/server?',
      answer: 'Check SMTP settings, SPF/DKIM/DMARC DNS records, and use authenticated email services like SendGrid or Mailgun.'
    },
    {
      question: 'How to add SSL on website?',
      answer: 'Purchase or activate free SSL, verify domain, install via hosting panel, and redirect HTTP to HTTPS.'
    },
    {
      question: 'How to fix speed of website for SEO?',
      answer: 'Compress images, minify code, use caching & CDN, and enable lazy loading.'
    },
    {
      question: 'How to convert website to mobile app with webtonative.com?',
      answer: 'Enter URL, configure app settings, download APK/IPA, and upload to Play Store/App Store.'
    },
    {
      question: 'How to create AI caller on autocalls.ai?',
      answer: 'Sign up, create AI caller, design workflow, and integrate with CRM or website triggers.'
    },
    {
      question: 'How to reduce website size on GoDaddy?',
      answer: 'Remove unused files, compress media, delete old backups, and optimize the database.'
    },
    {
      question: 'How to setup Google Merchant for eCommerce?',
      answer: 'Sign up on Merchant Center, verify site, upload product feed, and link to Google Ads.'
    },
    {
      question: 'How to add FB Pixel in website?',
      answer: 'Create pixel in Meta Business Suite, copy code, and paste in site <head> tag.'
    }
  ];
  res.json(answers);
};

