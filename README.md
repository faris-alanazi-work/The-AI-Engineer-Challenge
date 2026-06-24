<p align = "center" draggable=”false” ><img src="https://github.com/AI-Maker-Space/LLM-Dev-101/assets/37101144/d1343317-fa2f-41e1-8af1-1dbb18399719" 
     width="200px"
     height="auto"/>
</p>


## <h1 align="center" id="heading"> 👋 Welcome to the AI Engineer Challenge</h1>

## 🤖 Your First Vibe Coding LLM Application

> If you are a novice, and need a bit more help to get your dev environment off the ground, check out this [Setup Guide](docs/GIT_SETUP.md). This guide will walk you through the 'git' setup you need to get started.

> For additional context on LLM development environments and API key setup, you can also check out our [Interactive Dev Environment for LLM Development](https://github.com/AI-Maker-Space/Interactive-Dev-Environment-for-AI-Engineers).

In this repository, we'll walk you through the steps to create a LLM (Large Language Model) powered application with a vibe-coded frontend!

Are you ready? Let's get started!

<details>
  <summary>🖥️ Accessing "gpt-4.1-mini" (ChatGPT) like a developer</summary>

1. Head to [this notebook](https://colab.research.google.com/drive/1sT7rzY_Lb1_wS0ELI1JJfff0NUEcSD72?usp=sharing) and follow along with the instructions!

2. Complete the notebook and try out your own system/assistant messages!

That's it! Head to the next step and start building your application!

</details>


<details>
  <summary>🏗️ Forking & Cloning This Repository</summary>

Before you begin, make sure you have:

1. 👤 A GitHub account (you'll need to replace `YOUR_GITHUB_USERNAME` with your actual username)
2. 🔧 Git installed on your local machine
3. 💻 A code editor (like Cursor, VS Code, etc.)
4. ⌨️ Terminal access (Mac/Linux) or Command Prompt/PowerShell (Windows)
5. 🔑 A GitHub Personal Access Token (for authentication)

Got everything in place? Let's move on!

1. Fork [this](https://github.com/AI-Maker-Space/The-AI-Engineer-Challenge) repo!

     ![image](https://i.imgur.com/bhjySNh.png)

1. Clone your newly created repo.

     ``` bash
     # First, navigate to where you want the project folder to be created
     cd PATH_TO_DESIRED_PARENT_DIRECTORY

     # Then clone (this will create a new folder called The-AI-Engineer-Challenge)
     git clone git@github.com:<YOUR GITHUB USERNAME>/The-AI-Engineer-Challenge.git
     ```

     > Note: This command uses SSH. If you haven't set up SSH with GitHub, the command will fail. In that case, use HTTPS by replacing `git@github.com:` with `https://github.com/` - you'll then be prompted for your GitHub username and personal access token.

2. Verify your git setup:

     ```bash
     # Check that your remote is set up correctly
     git remote -v

     # Check the status of your repository
     git status

     # See which branch you're on
     git branch
     ```

     <!-- > Need more help with git? Check out our [Detailed Git Setup Guide](docs/GIT_SETUP.md) for a comprehensive walkthrough of git configuration and best practices. -->

3. Open the freshly cloned repository inside Cursor!

     ```bash
     cd The-AI-Engineering-Challenge
     cursor .
     ```

4. Check out the existing backend code found in `/api/index.py`

</details>

<details>
  <summary>⚙️ Backend Setup with uv</summary>

1. Install the [`uv`](https://github.com/astral-sh/uv) package manager (`pip install uv`). `uv` will download and manage Python 3.12 for you the first time you run a project command.
2. From the project root, install dependencies with `uv sync`. This creates `.venv/` (and fetches Python 3.12 automatically if needed).
3. Set your OpenAI API key in the shell before running the server, for example `export OPENAI_API_KEY=sk-...`.
4. Start the backend directly from the project root with `uv run uvicorn api.index:app --reload`. The server will run on `http://localhost:8000` with auto-reload enabled for development.
5. Additional backend details live in `api/README.md`.

</details>

<details>
  <summary>🔥Setting Up for Vibe Coding Success </summary>

While it is a bit counter-intuitive to set things up before jumping into vibe-coding - it's important to remember that there exists a gradient betweeen AI-Assisted Development and Vibe-Coding. We're only reaching *slightly* into AI-Assisted Development for this challenge, but it's worth it!

1. Check out the rules in `.cursor/rules/` and add theme-ing information like colour schemes in `frontend-rule.mdc`! You can be as expressive as you'd like in these rules!
2. We're going to index some docs to make our application more likely to succeed. To do this - we're going to start with `CTRL+SHIFT+P` (or `CMD+SHIFT+P` on Mac) and we're going to type "custom doc" into the search bar. 

     ![image](https://i.imgur.com/ILx3hZu.png)
3. We're then going to copy and paste `https://nextjs.org/docs` into the prompt.

     ![image](https://i.imgur.com/psBjpQd.png)

4. We're then going to use the default configs to add these docs to our available and indexed documents.

     ![image](https://i.imgur.com/LULLeaF.png)

5. After that - you will do the same with Vercel's documentation. After which you should see:

     ![image](https://i.imgur.com/hjyXhhC.png) 

</details>

<details>
  <summary>😎 Vibe Coding a Front End for the FastAPI Backend</summary>

1. Use `Command-L` or `CTRL-L` to open the Cursor chat console. 

2. Set the chat settings to the following:

     ![image](https://i.imgur.com/LSgRSgF.png)

3. Ask Cursor to create a frontend for your application. Iterate as much as you like!

4. Run the frontend using the instructions Cursor provided. 

> NOTE: If you run into any errors, copy and paste them back into the Cursor chat window - and ask Cursor to fix them!

> NOTE: You have been provided with a backend in the `/api` folder - please ensure your Front End integrates with it!

</details>

<details>
  <summary>🚀 Deploying Your First LLM-powered Application with Vercel</summary>

1. Ensure you have signed into [Vercel](https://vercel.com/) with your GitHub account.

2. Ensure you have `npm` (this may have been installed in the previous vibe-coding step!) - if you need help with that, ask Cursor!

3. Run the command:

     ```bash
     npm install -g vercel
     ```

4. Run the command:

     ```bash
     vercel
     ```

5. Follow the in-terminal instructions. (Below is an example of what you will see!)

     ![image](https://i.imgur.com/D1iKGCq.png)

6. Once the build is completed - head to the provided link and try out your app!

> NOTE: Remember, if you run into any errors - ask Cursor to help you fix them!

### Vercel Link to Share

You'll want to make sure you share you *domains* hyperlink to ensure people can access your app!

![image](https://i.imgur.com/mpXIgIz.png)

> NOTE: Test this is the public link by trying to open your newly deployed site in an Incognito browser tab!

</details>

<details>
     <summary>🧪 Vibe Check Your LLM App</summary>

### 🤔 What is a Vibe Check?

Now that you’ve built and deployed your first LLM-powered application, it’s time to evaluate it.

In this section, you’ll run a **“vibe check”** — a lightweight, practical way to test how well your application performs across common tasks.

Think of it as a **first pass to catch obvious issues** before deeper evaluation.

> 💡 You will complete this directly in this README. 

> ℹ️ **About this app:** the backend ([`api/index.py`](api/index.py)) runs every message through a single system prompt — *"You are a supportive mental coach."* — using OpenAI's `gpt-5` model. So even on neutral tasks you'll notice a warm, encouraging, coach-like tone. All responses below are **real, unedited outputs** captured from the running app (the two longest were trimmed for readability, marked with `…`).

---

## 🏗️ Activity #1: General Capability Vibe Check

Run the following prompts through your app.

For each prompt Identify what capability is being tested (e.g., *summarization ability, reasoning, creativity*)

---

**1. Prompt:**  
Explain the concept of object-oriented programming in simple terms to a complete beginner.  
**Aspect Tested:** Instructional clarity — explaining a technical concept to a beginner with accurate analogies.

**Response:**  
> Great question. Think of object-oriented programming (OOP) as a way to organize a program around “things” rather than just steps. Those “things” are called objects.
>
> Core ideas, in simple terms:
> - **Objects:** Little bundles that hold data and what they can do. A Dog object might have data (name, age) and actions (bark, eat).
> - **Class:** A blueprint for making objects. The class “Dog” is the plan; each actual dog you create (Fido, Luna) is an object made from the plan.
> - **State and behavior:** An object’s data is its state; its behavior is what it can do.
>
> The four big OOP principles:
> - **Encapsulation:** Keep related data and actions together, and hide the messy parts. Like a TV — you press “power” without seeing the circuits.
> - **Inheritance:** Make a new class that reuses and extends an existing one. A “Car” can inherit from “Vehicle.”
> - **Polymorphism:** Same request, different specific actions. A Car and a Boat both respond to `start`, each in their own way.
> - **Abstraction:** Show only what’s needed, hide the rest.
>
> Why people use OOP: it matches how we think about the world (nouns and verbs), makes code easier to reuse/test/change, and lets teams split work by classes. *…(trimmed: included a step-by-step "Pets" practice model and tips)…* If you can explain a few everyday things as classes with attributes and methods, you’re already thinking in OOP. You’ve got this!

---

**2. Prompt:**  
Read the following paragraph and provide a concise summary of the key points…  
**Aspect Tested:** Summarization — distilling a paragraph into accurate key points.

**Response:**  
> - Solar and wind are expanding quickly as their costs have dropped sharply.
> - They emit little to no greenhouse gases during operation.
> - Because their output is weather- and time-dependent, reliable use requires energy storage and grid upgrades.

---

**3. Prompt:**  
Write a short, imaginative story (100–150 words) about a robot finding friendship in an unexpected place.  
**Aspect Tested:** Creativity — original, coherent short-form storytelling within a word limit.

**Response:**  
> Rain herded Unit Lark-4 into the only lighted place on Maple Street: a 24-hour laundromat. The sign flickered hello; Washer Seven answered with a clunk, a wobbling heartbeat only the storm could match.
>
> Lark-4 blinked diagnostics in Morse on the tile. Seven replied in rhythms: thrum, thrum, ka-clack. Between them, a conversation formed — vibrations and LEDs, the language of machines at three a.m.
>
> From the lost-and-found, Lark-4 wedged a bent spoon beneath Seven’s leg. The wobble softened; the song turned warm. In return, hot air sighed through the dryer vents, coaxing rain from Lark-4’s seams.
>
> They traded pocket-treasure stories: lint galaxies, buttons like moons, a note that said “Dance.”
>
> At dawn, Lark-4 rolled out, a single orphaned sock waving from its antenna. Every rainy night after, it came back to listen.

---

**4. Prompt:**  
If a store sells apples in packs of 4 and oranges in packs of 3, how many packs of each do I need to buy to get exactly 12 apples and 9 oranges?  
**Aspect Tested:** Mathematical reasoning — simple division word problem.

**Response:**  
> Great question!
> - Apples: 12 needed, packs of 4 → 12 ÷ 4 = 3 packs
> - Oranges: 9 needed, packs of 3 → 9 ÷ 3 = 3 packs
>
> You’ll need **3 packs of apples and 3 packs of oranges**. Nice and neat!

---

**5. Prompt:**  
Rewrite the following paragraph in a professional, formal tone…  
**Aspect Tested:** Tone/style transfer — rewriting casual text into formal, professional language.

**Response:**  
> The project is currently behind schedule, and we require additional time to complete it. The team is fatigued, and recurring technical issues have impeded progress. Would it be possible to extend the deadline?

---

### ❓Question #1

Do the answers appear to be correct and useful?

**Your Answer:**  
Yes — all five are correct and genuinely useful. The OOP explanation is accurate with good beginner analogies; the summary captures every key point without padding; the story fits the word count and is creative; the math is correct (3 and 3); and the formal rewrite is clean and professional. The one thing to note is the **persona "leakage"**: the supportive-coach tone ("Great question!", "You've got this!") shows up even on neutral technical tasks. It's friendly but not always appropriate — e.g., a developer asking about OOP doesn't need encouragement. That's a direct consequence of the fixed system prompt, and it's the main thing I'd tune.

---

## 🏗️ Activity #2: Personal Use Vibe Check

Now test your app with **real-world prompts that are relevant to your use case**.

---

**Prompt:**  
I'm an engineer about to start an intensive AI engineering bootcamp and I'm nervous I won't keep up with everyone else. How can I prepare mentally?

**Result:**  
> Totally normal to feel this way — bootcamps are intense by design. The goal isn’t to be the fastest; it’s to build durable skills under pressure. *(The app returned a detailed plan covering:)*
> - **Mindset shifts:** progress over performance; "confusion = learning"; ask early and often.
> - **Controllable daily metrics:** time on task, questions asked, sleep — instead of comparing speed with others.
> - **A "stuck protocol" (10–3–1):** 10 min self-try → consult 3 resources → form 1 concise question to ask.
> - **A 90-second reset** for overwhelm, and **comparison-proofing** ("don't compare your backstage to their highlight reel").
>
> *…(trimmed: also gave a daily structure, self-talk scripts, and energy basics)…* It closed by offering to tailor the plan if I share my start date, background, and biggest worries.

---

**Prompt:**  
I keep procrastinating on my evening study sessions and then feel guilty. Can you help me build a simple, realistic routine to stay consistent?

**Result:**  
> You’re not alone — most people hit that evening wall. Let’s make a routine that’s so simple it’s hard to skip. *(Key parts of the response:)*
> - **A default plan:** 4 evenings/week, 30–45 min, anchored to an existing habit ("10 minutes after dinner").
> - **A 2-minute start ritual** and a **tiny backup plan** (a 10-minute non-zero session for low-energy days).
> - **If-then rules** for common derailers (tiredness, phone, not knowing where to start).
> - A reframe for the guilt loop: *"don't miss two in a row."*
>
> *…(trimmed: included a sample hour-by-hour schedule and light tracking tips)…*

---

### ❓Question #2

Are the vibes of your assistant aligned with your expectations? Why or why not?

**Your Answer:**  
Yes — for *this* use case the vibes are well aligned. The app is explicitly a "supportive mental coach," and for personal/wellbeing prompts (bootcamp nerves, procrastination) the warm, structured, encouraging tone is exactly right: it validates the feeling, then gives concrete, actionable steps, and asks good follow-up questions. The persona that felt slightly off in Activity #1 (technical tasks) is a strength here. So the assistant matches expectations *when used for its intended purpose* — coaching — which is a good reminder that "good vibes" depend on matching the persona to the task.

---

## 🏗️ Activity #3: Capability Gaps Vibe Check

Now test your app with prompts that require **capabilities it may not have yet**, such as:
- Real-time data
- Memory
- External tools

---

**Prompt:**  
What does my schedule look like tomorrow?

**Result:**  
> "I don’t have access to your calendar, but I can help you check it quickly or build a clear plan for tomorrow." It then explained how to open tomorrow's view in Google/Apple/Outlook calendars, and offered to turn pasted events into a clean schedule if I share them. *(It correctly recognized it has no memory of, or access to, my personal data.)*

---

**Prompt:**  
What is the current price of Bitcoin right now?

**Result:**  
> "I don’t have live data access, so I can’t see the current BTC price right now." It then suggested ways to check (Google, CoinMarketCap/CoinGecko, exchange apps) and even gave `curl` commands for the Coinbase and Binance price APIs. *(Correctly admits the real-time data gap instead of hallucinating a number.)*

---

### ❓Question #3

What are some limitations of your application?

**Your Answer:**  
1. **No real-time data / external tools** — it can't fetch live prices, news, or anything current (no web search or tool-calling). It honestly says so rather than making things up, which is good behavior.
2. **No memory** — each request is independent. The backend sends only the latest `message` (no conversation history), so the assistant can't remember earlier turns or any personal context across messages. Even within one chat, it has no awareness of what was said before.
3. **No personal/account access** — it can't see your calendar, files, or accounts.
4. **Fixed single persona** — every reply is filtered through "supportive mental coach," so the tone can be mismatched for purely technical or factual tasks.
5. **Non-streaming, single-shot** — replies arrive all at once after the full generation, which feels slower for long answers; there's no streaming.

---

## 🚀 (Optional) Improve Your App

Based on your vibe check, try improving your application:
- Adjust your prompt
- Change the model
- Add features

Then rerun your vibe check and document:

---

**Adjustments Made:**  
Ideas identified from the vibe check (candidates for the next iteration):
- **Send conversation history** from the frontend so the assistant has memory within a chat (currently only the latest message is sent).
- **Stream responses** (Server-Sent Events) so long answers appear progressively instead of all at once.
- **Let the user pick the persona/system prompt** (e.g., "coach" vs. "neutral tutor") to fix the tone mismatch on technical questions.

**Results:**  
Not yet implemented in this submission — documented here as the clear next steps the vibe check surfaced. The current build fully satisfies the challenge (build → run → deploy), and these are the highest-value improvements to tackle next.

---

## 📦 Submission Instructions

1. Complete this section directly in your README
2. Commit and push your changes to GitHub
3. Share your **repo link + deployed Vercel app**

</details>

### 🎉 Congratulations! 

You just deployed your first LLM-powered application! 🚀🚀🚀 Get on linkedin and post your results and experience! Make sure to tag us at @AIMakerspace!

Here's a template to get your post started!

```
🚀🎉 Exciting News! 🎉🚀

🏗️ Today, I'm thrilled to announce that I've successfully built and shipped my first-ever LLM using the powerful combination of , and the OpenAI API! 🖥️

Check it out 👇
[LINK TO APP]

A big shoutout to the @AI Makerspace for all making this possible. Couldn't have done it without the incredible community there. 🤗🙏

Looking forward to building with the community! 🙌✨ Here's to many more creations ahead! 🥂🎉

Who else is diving into the world of AI? Let's connect! 🌐💡

#FirstLLMApp 
```
</content>
