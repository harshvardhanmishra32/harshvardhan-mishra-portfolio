# Harshvardhan Mishra Portfolio

A personal portfolio website for Harshvardhan Mishra, an aspiring AI/ML Engineer and Software Developer based in Lucknow, Uttar Pradesh, India.

The site uses a static HTML/CSS/JavaScript frontend with a Three.js animated background, GSAP scroll animations, profile sections, project cards, leadership history, certifications, education, and a Vercel serverless contact endpoint.

## Preview

Open the portfolio locally at:

```text
http://127.0.0.1:3000/
```

Profile photo asset:

```text
portfolio_assests/Harshvardhan_Profile.jpg
```

## Portfolio Focus

- AI/ML engineering
- Software development
- Data science
- Python automation
- Full-stack applications
- Technical community leadership

## Featured Projects

- [HireLens AI](https://github.com/harshvardhanmishra32/HireLens_AI)
- [AI Compliance Review](https://github.com/harshvardhanmishra32/ai-compliance-review)
- [AI Detective: Solve the Mystery](https://github.com/harshvardhanmishra32/ai-detective-solve-the-mystery)
- [Lark Copilot](https://github.com/harshvardhanmishra32/lark-copilot)
- DevScope AI
- AI Interview Preparation Platform
- Face Recognition Attendance System
- AI Travel Operations Platform
- Tech Shiksha Learning App

## Certifications

- [Apply AI at Work Pathway Completion](https://oaiacademy.credential.net/da4b614c-e4b2-4387-8704-a0dcd40983a3#acc.xWew7Spi) - OpenAI
- [Claude Academy: Building effective human-agent teams (beta)](https://academy.claude.com/verify/7186cc367aab70ae6de96c580435e9ab) - Anthropic
- [Agentic AI Certified Foundations Associate](https://catalog-education.oracle.com/ords/certview/sharebadge?id=BBA4C05F73978077AEED2758C60AF7F108DD3528322136AA7AD42700877E39B9) - Oracle
- [Python Essentials 1](https://www.credly.com/badges/3e76c0fd-634b-4097-8ed1-2a900617a85e/linked_in?t=sx0if4)
- [AI Python for Beginners](https://learn.deeplearning.ai/accomplishments/01e33b7b-da4a-4501-a645-e0a06b820a5b?usp=sharing)
- [Azure AI Essentials](https://www.linkedin.com/learning/certificates/74b76a58513940ebae4c5d37bdcc02fd2ead070c8f9ed92ea02bee0150dd80b6?trk=share_certificate)
- [Career Essentials in Software Development](https://www.linkedin.com/learning/certificates/f55626e039431b3c781838a856e080f1d864bb5d5919eed9d12dc1fc57a6a5c0?trk=share_certificate)
- [TCS iON Career Edge](portfolio_assests/TCS_iON_Career_Edge_Certificate.pdf)
- [Project Management](https://www.linkedin.com/learning/certificates/cd354cca32a27b8e03c9b1b1628cd1039204bbc4ced54d619d403d54d94d878e?trk=share_certificate)

## Local Development

For a simple static preview without installing dependencies:

```bash
python3 -m http.server 3000
```

For the Vercel serverless contact function:

```bash
npm i -g vercel
echo "RESEND_API_KEY=your_resend_key" > .env
vercel dev
```

## Contact

- Primary email (including contact form): harshvardhanmishra426@gmail.com
- Secondary email: harshvardhanmishra31@gmail.com
- Phone: 8871538541
- GitHub: https://github.com/harshvardhanmishra32
- LinkedIn: https://www.linkedin.com/in/harshvardhan-mishra-2b0b89287
- Location: Lucknow, Uttar Pradesh, India

## Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── 3d_background.js
├── api/
│   └── submit.js
├── package.json
├── package-lock.json
└── portfolio_assests/
    ├── Harshvardhan_Profile.jpg
    └── TCS_iON_Career_Edge_Certificate.pdf
```

## GitHub Pages

This is a static portfolio, so it can be published with GitHub Pages from the repository root. In the GitHub repository, open **Settings > Pages**, choose **Deploy from a branch**, select the `main` branch and `/root`, then save.

© 2026 Harshvardhan Mishra. All Rights Reserved.
