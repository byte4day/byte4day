<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/sunrise.png" />
    <img src="assets/sunrise.gif" width="100%" alt="Numan Hayder · numancli. ASCII birds fly over a lakeside cabin at sunrise." />
  </picture>
</p>

<p align="center">
  <a href="https://www.numan.fun"><b>numan.fun</b></a> /
  <a href="https://www.numan.fun/cv.pdf">CV</a> /
  <a href="https://github.com/numancli?tab=repositories">Repos</a> /
  <a href="https://github.com/numancli/skills">Skills</a>
</p>

**Hi, I’m Numan.** I like building little things that change how I use my computer. Sometimes that’s a music player at the top of my screen. Sometimes it’s an entire Linux desktop so an AI agent can use Firefox without stealing my mouse.

I’m building [Modu](https://modu.ubits.tech) at [UBITS Technologies](https://github.com/UBITS-Technologies). It lets teams review and approve changes in Discord, Slack and WhatsApp.

## My desktop toolkit

<p align="center">
  <a href="https://github.com/numancli/terminal-linux"><img src="assets/linux.png" width="49%" alt="terminal-linux · Give an agent its own Linux desktop" /></a>
  <a href="https://github.com/numancli/nummode"><img src="assets/num.png" width="49%" alt="nummode · Pick skills for a coding task" /></a><br />
  <a href="https://github.com/numancli/away-cli"><img src="assets/away.png" width="49%" alt="Away CLI · Approve a coding agent’s requests from WhatsApp" /></a>
  <a href="https://github.com/numancli/lost-island-archcraft-sway"><img src="assets/island.png" width="49%" alt="Lost Island · Desktop controls for Sway" /></a>
</p>

**At the keyboard** · [terminal-linux](https://github.com/numancli/terminal-linux) lets me watch an agent use a separate desktop and take over mid-task. For a bigger job, I give [nummode](https://github.com/numancli/nummode) the whole brief. It picks the skills to use and checks the work.

**Away from it** · [Away CLI](https://github.com/numancli/away-cli) brings progress updates and approval requests to WhatsApp. Back at my desk, Lost Island puts music and quick controls within reach on [Sway](https://github.com/numancli/lost-island-archcraft-sway) and [Windows](https://github.com/numancli/lost-island-windows).

## Beyond the desktop

[**Second Look**](https://github.com/numancli/second-look) · What would you do if a message claiming to be from your bank asked you to act immediately? Older adults can practise that conversation with a simulated scammer and learn which phrases to question.

[**QuranFlow**](https://github.com/numancli/quranflow) · One of my shortest commands is `play-quran yasin`. It starts a recitation in the background while I work.

[**AyahPath**](https://github.com/numancli/AyahPath) · A place to read Qur’anic verses and Hadith, write down reflections and keep track of prayers.

## Skills, experiments & source

<details>
<summary><b>Try nummode or install the full set of skills</b></summary>

Start with the [skills repository](https://github.com/numancli/skills). The first command inside the folder lists each skill and tells you which dependencies are missing.

```sh
git clone https://github.com/numancli/skills
cd skills
./install.sh --list
./install.sh nummode
```

For the whole collection, preview the steps with `./install.sh --dry-run`, then run `./install.sh` and restart your coding agent.

| If you want to… | Start here |
| --- | --- |
| Trace a claim back to its source | [Deep Research](https://github.com/numancli/deep-research) |
| Compare a rebuilt page with the original | [Copycat](https://github.com/numancli/Copycat) |
| Turn a storyboard into a product demo | [Product Video](https://github.com/numancli/claude-video-skill) |
| Check a deployment or roll it back | [DevOps Agent](https://github.com/numancli/devops-agent) |

</details>

<details>
<summary><b>Desktop utilities, assistants and experiments</b></summary>

- **On the desktop** · Check model limits with [AI Usage](https://github.com/numancli/AI-Usage-Extension), sketch in [WhiteBoard](https://github.com/numancli/WhiteBoard) or cut vertical clips with [GTA 6 Clipper](https://github.com/numancli/gta6-clipper).
- **In the terminal** · [terminal-mcp](https://github.com/numancli/terminal-mcp) adds local approvals for shell commands. [PxForge](https://github.com/numancli/PxForge) turns a repository into a single context document.
- **In chat** · [NezoPer](https://github.com/numancli/NezoPer) remembers WhatsApp conversations. [bite-watch](https://github.com/numancli/bite-watch) helps pick a film, and [Makeup Guide](https://github.com/numancli/Claude-makeup-skill) asks about preferences before recommending products.
- **On paper** · [My AI OS concept](https://github.com/numancli/numancli-ai-idea) explores what it might feel like to run a computer by voice.

</details>

<details>
<summary><b>Behind the pixels</b></summary>

The letters above are built from rows of `#` characters. The ripples are strings of `~`. The birds change shape as they cross the lake. Both scenes loop every eight seconds.

I drew each frame with JavaScript and encoded the loops with FFmpeg. [Open the drawing code](scripts/ascii.cjs) to change the palette, move the cabin or adjust the train speed.

</details>

<br />

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/night.png" />
  <img src="assets/night.gif" width="100%" alt="~/numancli $ exit · A train rolls across a bridge under a crescent moon." />
</picture>
