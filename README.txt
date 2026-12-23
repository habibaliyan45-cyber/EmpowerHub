EmpowerHub - A project by Muhammad Aliyan Habib

HOW TO PUT IT ONLINE
For the full site with AI, deploy to Vercel:
1. Import this project folder into a Vercel project.
2. In Vercel Project Settings > Environment Variables, add OPENAI_API_KEY
   with your secret OpenAI API key. Never put this key in an HTML or JS file.
   Create an OpenAI API key at https://platform.openai.com/api-keys.
3. Deploy (or redeploy after adding the variable). The AI endpoint is
   /api/chat and the site calls it automatically.

RUN LOCALLY (WINDOWS)
1. Install Python 3 if it is not already installed.
2. Double-click START_EMPOWERHUB.bat.
3. Enter your OpenAI API key in the terminal prompt. It is not saved in a
   file. Keep the terminal open while using the site.
4. The website opens at http://127.0.0.1:8000. Press Ctrl+C in the terminal
   when you are done.

The local server uses only Python's standard library. To run its checks:
  py -3 -m unittest discover -s tests

GitHub Pages can host only the static pages; its free hosting does not run
the /api/chat backend. If you keep using GitHub Pages, the AI chat cannot
connect until you host a backend elsewhere and set EH_CHAT_CONFIG.endpoint
to that backend URL before chatbot.js loads. That backend must allow your
site's origin and implement POST {messages, lang} -> {"reply":"..."}.

STATIC SITE ONLY (GitHub Pages)
1. Unzip this file.
2. Open the "empowerhub" folder and upload EVERYTHING inside it to your GitHub repo
   (Add file > Upload files). index.html must be at the top level of the repo.
3. Keep all file names exactly as they are; file paths can be case-sensitive.
4. Wait a minute, then open your site and press Ctrl+Shift+R.

FILES
api/chat.js           Secure server-side OpenAI chat endpoint
.env.example          Example name of the OpenAI key for deployment settings
.gitignore             Prevent local secrets and Vercel settings being uploaded
run_local.py          Local website server and secure OpenAI proxy
START_EMPOWERHUB.bat  Windows launcher for the local website
tests/                 Tests for chat validation and OpenAI responses
index.html            Home page (lists every section)
help.html             Get Help
career.html          Career guide
cv.html               CV builder (PDF download)
money.html            Money tools
opportunities.html    Opportunities
roadmap.html          Learning roadmap
pakistan.html         Pakistan programs
impact.html           Impact
courses.html          Courses, sign in, dashboard
style.css             All styling
app.js                Main code (English/Urdu text, tools, search)
motion.js             Animations
phase2.js             Accounts and courses (Firebase)
firebase-config.js    Put your Firebase settings here
firestore.rules       Database security rules (publish in Firebase console)
chatbot.css           AI Career Advisor chat widget - styling
chatbot.js            AI Career Advisor chat widget - code and settings

NOTE: Open the site through your GitHub link or a local server, and keep all files in one folder.

IMAGES (folder: images/)
logo.svg            The EmpowerHub logo (header, footer, browser tab)
icon-*.svg          One icon per section
hero.svg            Illustration on the home page
og.png / og.svg     Picture shown when the link is shared (WhatsApp, Facebook)
icon-192.png        Phone home-screen icon

ADDING YOUR OWN PHOTOS OR LOGO
1. Copy the picture into the images/ folder, e.g. images/team.jpg
2. In the page, add:  <img src="images/team.jpg" alt="Describe the picture" width="800" height="500" loading="lazy">
3. To replace the logo, save your file as images/logo.svg (or change the file name in the HTML).
Tip: keep photos under 300 KB (resize them first) so the site stays fast on mobile data.

PHOTOS
photo-cv.jpg        Used behind the headings of the CV, Money, Opportunities and Courses pages and the home page
photo-mentor.jpg    Used behind the headings of Get Help, Career, Roadmap, Pakistan and Impact
To use a different photo on a page, change the image name in that page's HTML: look for  --photo:url(images/photo-mentor.jpg)
and --pos:50% 38%  (the second number moves the picture up or down inside the banner).

AI CAREER ADVISOR CHATBOT
It is already added to every page (the two lines before </body>):
  <link rel="stylesheet" href="chatbot.css">
  <script src="chatbot.js" defer></script>
The button appears bottom-right. On Vercel, api/chat.js securely connects
the chat to OpenAI using the OPENAI_API_KEY environment variable. The key
must never be added to chatbot.js or any other browser-visible file.

COLOR PALETTE (set at the top of style.css)
Deep midnight teal  #073a41  (header, footer, headings, buttons)   darker: #052b31
Soft pearl          #f4f2ec  (page background)                      cards: #fbfaf6
Vibrant neon lime   #bfff00  (highlights, main buttons, active menu, online dot)
Lime is used as a fill with dark teal text. It is never used as small text on pearl (too hard to read).
To change a color, edit the matching --variable in :root at the top of style.css.
