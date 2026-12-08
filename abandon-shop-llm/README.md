> 📦 One of three challenges in this repo — short writeup in the [root README](../README.md#writeups).

# Abandon Shop LLM — web-security CTF challenge

An "abandoned" e-commerce storefront whose AI customer-support assistant can be
**prompt-injected through poisoned product reviews** to trigger a privileged
tool, reset the admin password, and reveal the flag.

Stack: Node.js / Express · SQLite · EJS · Docker Compose · any OpenAI-compatible LLM endpoint.

> 📦 This challenge, with full writeups and the other two challenges, lives in
> **[jittiponst/ctf-challenges](https://github.com/jittiponst/ctf-challenges)**.

## Run it

```bash
cp .env.example .env    # set GZCTF_FLAG (and point LLM_BASE_URL at your model)
docker compose up -d    # port mappings: see docker-compose.yml
```

## Notes

- Educational content built for ISAG (KMITL cybersecurity lab) CTF events and lab onboarding.
- The shipped `shop.db` is seeded demo data; the flag is injected via `GZCTF_FLAG` at deploy time.
- Run only in an isolated / local environment.
