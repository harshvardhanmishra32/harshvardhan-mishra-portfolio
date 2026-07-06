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

- DevScope AI
- AI Interview Preparation Platform
- Face Recognition Attendance System
- AI Travel Operations Platform
- Tech Shiksha Learning App
- Hotel Management System
- PDF to Audio Book using Python
- Tic Tac Toe Game using React.js

## Local Development

For a simple static preview without installing dependencies:

```bash
python3 -m http.server 3000
```

For the Vercel serverless contact function:

```bash
npm i -g vercel
echo "RESEND_API_KEY=your_resend_key" > .env
echo "RECEIVER_EMAIL=harshvardhanmishra31@gmail.com" >> .env
vercel dev
```

## Contact

- Email: harshvardhanmishra31@gmail.com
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
    └── Harshvardhan_Profile.jpg
```

## GitHub Pages

This is a static portfolio, so it can be published with GitHub Pages from the repository root. In the GitHub repository, open **Settings > Pages**, choose **Deploy from a branch**, select the `main` branch and `/root`, then save.

© 2026 Harshvardhan Mishra. All Rights Reserved.
