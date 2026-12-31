<a href="https://harshvardhan-mishra-portfolio.vercel.app/">
  <img src="portfolio_assests/portfolio-preview.png" width="100%" alt="Harshvardhan Mishra | AI/ML and software development portfolio">
</a>

<p align="center">
  <strong><a href="https://harshvardhan-mishra-portfolio.vercel.app/">Live portfolio</a></strong>
  &nbsp; &middot; &nbsp;
  <a href="https://github.com/harshvardhanmishra32">GitHub</a>
  &nbsp; &middot; &nbsp;
  <a href="https://www.linkedin.com/in/harshvardhan-mishra-2b0b89287">LinkedIn</a>
  &nbsp; &middot; &nbsp;
  <a href="mailto:harshvardhanmishra426@gmail.com">Email me</a>
</p>

# Hi, I'm Harshvardhan Mishra

I'm an **AI/LLM Intern at Springer Capital** and a Computer Science and Engineering student at **BBDNIIT, Lucknow**. I build tools that help people check an AI's work, whether that means explaining a resume match or tracing a claim back to a line in an interview.

At BBDNIIT, I coordinate workshops and hackathons with the [Abhikalp Technical Society](https://harshvardhan-mishra-portfolio.vercel.app/#experience).

## Selected projects

| Project | What you can do | Built with |
| :--- | :--- | :--- |
| [**HireLens AI**](https://github.com/harshvardhanmishra32/HireLens_AI) | Compare a resume with a job description and see which skills explain the match score, even from a scanned PDF. | FastAPI, Next.js, Tesseract OCR |
| [**AI Compliance Review**](https://github.com/harshvardhanmishra32/ai-compliance-review) | Mask names and account numbers before sending financial documents to an AI model. Authorized reviewers can compare the original and masked text. | Python, Microsoft Presidio, FastAPI |
| [**AI Detective**](https://github.com/harshvardhanmishra32/ai-detective-solve-the-mystery) | Reconstruct a fictional incident from interviews and logs. Check the model's explanation against the lines it cites. | Python, Ollama, Qwen3 |
| [**Lark Copilot**](https://github.com/harshvardhanmishra32/lark-copilot) | Practice a role-specific interview on macOS, follow the transcript and review feedback after the session. | Electron, React, Gemini Live |

**Try a case:** A laptop disappears from a meeting room in Lucknow. Who took it, and did they have permission? [Read the evidence](https://github.com/harshvardhanmishra32/ai-detective-solve-the-mystery#case-1-the-last-entry-at-cedar-room), then [see how an interview and camera notes change the finding](https://github.com/harshvardhanmishra32/ai-detective-solve-the-mystery/blob/main/DEMO.md#offline-walkthrough). No installation needed.

<details>
<summary><strong>Five more projects and live demos</strong></summary>

| Repository | Focus | Demo |
| :--- | :--- | :--- |
| [DevScope AI](https://github.com/harshvardhanmishra32/Devscope-Ai) | GitHub profile analysis and resume scoring | [Open DevScope](https://devscope-ai-self.vercel.app/) |
| [PREPAI](https://github.com/harshvardhanmishra32/AI-Interview-Preparation-Platform) | Mock interviews for students and early-career developers | [Try PREPAI](https://ai-interview-preparation-platform-amber.vercel.app/) |
| [Face Recognition Attendance System](https://github.com/harshvardhanmishra32/Face-Recognition-Attendance-System) | Webcam attendance, local records and PDF reports | Desktop app |
| [AI Travel Operations Platform](https://github.com/harshvardhanmishra32/AI-travel-operations-platform) | Flights, hotels, budgets and visa checks | [Plan a trip](https://ai-travel-operations-platform.vercel.app) |
| [Tech Shiksha](https://github.com/harshvardhanmishra32/Tech-Shiksha-Learning-app) | A learning platform built with Next.js and React | [Explore Tech Shiksha](https://v0-learning-app-with-ai-rouge.vercel.app) |

</details>

## Technical skills

- **AI & ML:** Machine learning, deep learning, generative AI, retrieval-augmented generation (RAG), LangChain, PyTorch
- **Software & data:** Python, SQL, FastAPI, PostgreSQL, Redis, React, Next.js
- **Development tools:** Git, Docker, pytest, Vercel

## Certifications

- **OpenAI** / [Apply AI at Work Pathway Completion](https://oaiacademy.credential.net/da4b614c-e4b2-4387-8704-a0dcd40983a3#acc.xWew7Spi)
- **Anthropic** / [Claude Academy: Building effective human-agent teams (beta)](https://academy.claude.com/verify/7186cc367aab70ae6de96c580435e9ab)
- **Oracle** / [Agentic AI Certified Foundations Associate](https://catalog-education.oracle.com/ords/certview/sharebadge?id=BBA4C05F73978077AEED2758C60AF7F108DD3528322136AA7AD42700877E39B9)

<details>
<summary><strong>Six more credentials</strong></summary>

- **Cisco Networking Academy** / [Python Essentials 1](https://www.credly.com/badges/3e76c0fd-634b-4097-8ed1-2a900617a85e/linked_in?t=sx0if4)
- **DeepLearning.AI** / [AI Python for Beginners](https://learn.deeplearning.ai/accomplishments/01e33b7b-da4a-4501-a645-e0a06b820a5b?usp=sharing)
- **Microsoft** / [Azure AI Essentials](https://www.linkedin.com/learning/certificates/74b76a58513940ebae4c5d37bdcc02fd2ead070c8f9ed92ea02bee0150dd80b6?trk=share_certificate)
- **Microsoft and LinkedIn** / [Career Essentials in Software Development](https://www.linkedin.com/learning/certificates/f55626e039431b3c781838a856e080f1d864bb5d5919eed9d12dc1fc57a6a5c0?trk=share_certificate)
- **TCS iON** / [TCS iON Career Edge](portfolio_assests/TCS_iON_Career_Edge_Certificate.pdf)
- **Microsoft and LinkedIn** / [Project Management](https://www.linkedin.com/learning/certificates/cd354cca32a27b8e03c9b1b1628cd1039204bbc4ced54d619d403d54d94d878e?trk=share_certificate)

</details>

## Run the portfolio locally

```bash
git clone https://github.com/harshvardhanmishra32/harshvardhan-mishra-portfolio.git
cd harshvardhan-mishra-portfolio
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000/). The static site needs no build step. It loads fonts, icons, Three.js and GSAP from CDNs.

<details>
<summary><strong>How the site works and how to run the contact form</strong></summary>

| File | Purpose |
| :--- | :--- |
| [index.html](index.html) | Profile, projects, experience, skills and credentials |
| [style.css](style.css) | Layout, typography and responsive styles |
| [3d_background.js](3d_background.js) | Three.js star field and GSAP scroll animations |
| [script.js](script.js) | Timeline progress, interactions and form submission |
| [api/submit.js](api/submit.js) | Vercel function that sends contact messages through Resend |

The static server previews the form but cannot send email. To run the API, stop the static server, set `RESEND_API_KEY` in an untracked `.env.local` file and run `npx vercel dev` from the repository root. If you're using a fork, change `receiverEmail` in [api/submit.js](api/submit.js) before sending a test message.

</details>

---

**Get in touch:** [harshvardhanmishra426@gmail.com](mailto:harshvardhanmishra426@gmail.com) · [Secondary email](mailto:harshvardhanmishra31@gmail.com) · [Contact form](https://harshvardhan-mishra-portfolio.vercel.app/#contact)
