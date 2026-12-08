> 📦 One of three challenges in this repo — short writeup in the [root README](../README.md#writeups).

# Forgotten Endpoint — web-security CTF challenge

A product-search storefront with an **undocumented backup endpoint** left
exposed: discovering it, retrieving the credential leak, and decoding the
"encrypted" flag from the downloaded database is the whole challenge.

Stack: Node.js / Express · SQLite · EJS · Docker Compose.

> 📦 This challenge, with full writeups and the other two challenges, lives in
> **[jittiponst/ctf-challenges](https://github.com/jittiponst/ctf-challenges)**.

## Run it

```bash
cp .env.example .env    # set GZCTF_FLAG
docker compose up -d    # app listens on :3000 (see docker-compose.yml)
```

## Notes

- Educational content built for ISAG (KMITL cybersecurity lab) CTF events and lab onboarding.
- The shipped `shop.db` is seeded demo data; the flag is injected via `GZCTF_FLAG` at deploy time.
- Run only in an isolated / local environment.
