import os, time, hashlib
import feedparser, requests
from dateutil import parser as dtp

SUPERDESK_API = os.getenv("SUPERDESK_API", "http://superdesk-api:5000/api")
FEEDS = os.getenv("FEEDS", "https://cafef.vn/trang-chu.rss;https://vietstock.vn/rss/home.rss")
SESSION = requests.Session()

VAULT_ADDR = os.getenv("VAULT_ADDR", "http://vault:8200")
VAULT_TOKEN = os.getenv("VAULT_TOKEN", "root")
VAULT_SECRET_PATH = os.getenv("VAULT_SECRET_PATH", "secret/data/superdesk")

def load_secrets_from_vault():
    headers = {"X-Vault-Token": VAULT_TOKEN}
    url = f"{VAULT_ADDR}/v1/{VAULT_SECRET_PATH}"
    r = requests.get(url, headers=headers, timeout=10)
    r.raise_for_status()
    data = r.json().get("data", {}).get("data", {})
    user = data.get("username"); pwd = data.get("password")
    if not user or not pwd: raise RuntimeError("Vault secret missing 'username' or 'password'")
    return user, pwd

def login():
    user, pwd = load_secrets_from_vault()
    url = f"{SUPERDESK_API}/auth"
    r = SESSION.post(url, json={"username": user, "password": pwd}, timeout=15)
    r.raise_for_status()
    token = r.json().get("token")
    if not token: raise RuntimeError("Superdesk auth: token not found")
    SESSION.headers.update({"Authorization": f"Bearer {token}"})
    print("Authenticated with Superdesk using Bearer token from Vault")

def norm_item(e):
    guid = e.get('id') or e.get('guid') or hashlib.md5((e.get('link') or e.get('title','')).encode()).hexdigest()
    pub = e.get('published') or e.get('updated') or ''
    try: published = dtp.parse(pub).isoformat()
    except Exception: published = None
    return {
        'guid': guid,
        'headline': e.get('title'),
        'abstract': e.get('summary',''),
        'body_html': e.get('summary',''),
        'source': e.get('link'),
        'firstpublished': published,
        'slug': guid,
        'section': 'chung-khoan'
    }

def upsert_article(item):
    url = f"{SUPERDESK_API}/ingest"
    try:
        r = SESSION.post(url, json=item, timeout=30)
        if r.status_code in (200,201): print("Upsert ok:", item.get('guid')); return
        if r.status_code == 401:
            print("Token expired, re-auth ..."); login()
            r2 = SESSION.post(url, json=item, timeout=30)
            if r2.status_code in (200,201): print("Upsert ok after re-auth:", item.get('guid')); return
            else: print("Upsert fail after re-auth:", r2.status_code, r2.text[:200])
        else:
            print("Upsert fail:", r.status_code, r.text[:200])
    except Exception as ex:
        print("Error upserting:", ex)

def crawl_once():
    for feed in FEEDS.split(';'):
        f = feed.strip()
        if not f: continue
        try:
            d = feedparser.parse(f)
            for entry in d.entries[:50]:
                item = norm_item(entry)
                upsert_article(item)
        except Exception as e:
            print("Feed error:", f, e)

def main():
    login()
    interval = int(os.getenv("CRAWL_INTERVAL", "900"))
    while True:
        print("Crawling feeds ...")
        crawl_once()
        time.sleep(interval)

if __name__ == "__main__":
    main()
