# Pulkit Sharma, portfolio

Live: https://pulkitsharma240.github.io/Personal-Portfolio-Website/

The portfolio of a full-stack software development engineer in Jaipur, India.

- **The name is made of particles.** Up to 78,000 of them, moved in plain JavaScript and drawn with WebGL. They react to the mouse, write every tool in the skills list, and say hello at the end. About 3 ms of work per frame on a laptop.
- **The mouse is a small search glass.** It stays small, turns amber on links, says "Open" on the films, and over the little resume it becomes a real magnifier. The point in the middle is a normal cursor image, so it is never late.
- **How it works:** a small simulation of the chat and enquiry systems behind [tensaloom.tech](https://www.tensaloom.tech). Switch off the database, the sheet or an AI model and watch how the system recovers. The steps are the same as in the real code: two copies at once, an answer as soon as one is safe, one retry, and an honest message when nothing was saved.
- **No framework and no build step:** HTML, CSS and JavaScript, one page. Without scripts, or with "reduce motion" switched on, everything can still be read.

## Files

| File | What it is |
|---|---|
| `index.html` | The page and all its text |
| `css/site.css` | The design |
| `js/site.js` | Particles, films, menu, the system simulation |
| `assets/Pulkit_Sharma_SDE_Resume.pdf` | My resume, one page |
| `assets/` | Photo, films, fonts (Archivo and Geist Mono, both under the SIL Open Font License) |

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
