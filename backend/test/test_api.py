"""Backend API tests for Rachivyora."""
import os
import pytest
import requests
from urllib.parse import urlparse

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # Fallback to frontend/.env
    from pathlib import Path
    env = Path("/app/frontend/.env").read_text()
    for line in env.splitlines():
        if line.startswith("REACT_APP_BACKEND_URL="):
            BASE_URL = line.split("=", 1)[1].strip().strip('"')
            break
BASE_URL = BASE_URL.rstrip("/")


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def _no_mongo_id(obj):
    if isinstance(obj, list):
        return all(_no_mongo_id(x) for x in obj)
    if isinstance(obj, dict):
        return "_id" not in obj and all(_no_mongo_id(v) for v in obj.values())
    return True


class TestCollections:
    def test_paintings(self, api):
        r = api.get(f"{BASE_URL}/api/paintings", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 5
        assert _no_mongo_id(data)
        # required fields
        for p in data:
            for k in ("id", "title", "price", "artist", "category", "image", "description", "story", "medium"):
                assert k in p, f"missing {k} in {p}"

    def test_artists(self, api):
        r = api.get(f"{BASE_URL}/api/artists", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 4
        assert _no_mongo_id(data)

    def test_events(self, api):
        r = api.get(f"{BASE_URL}/api/events", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 3
        assert _no_mongo_id(data)


class TestEnquiries:
    def test_valid_enquiry(self, api):
        payload = {
            "name": "TEST_User",
            "email": "test_user@example.com",
            "message": "I love this painting",
            "topic": "Painting enquiry",
        }
        r = api.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=20)
        assert r.status_code == 201, r.text
        body = r.json()
        assert body.get("received") is True
        assert "id" in body and isinstance(body["id"], str) and len(body["id"]) > 0

    def test_valid_enquiry_without_topic(self, api):
        payload = {
            "name": "TEST_User2",
            "email": "test_user2@example.com",
            "message": "Hello",
        }
        r = api.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=20)
        assert r.status_code == 201
        assert r.json().get("received") is True

    def test_invalid_email(self, api):
        payload = {"name": "TEST_x", "email": "not-an-email", "message": "hi"}
        r = api.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=20)
        assert r.status_code == 422

    def test_empty_name(self, api):
        payload = {"name": "", "email": "a@b.com", "message": "hi"}
        r = api.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=20)
        assert r.status_code == 422

    def test_empty_message(self, api):
        payload = {"name": "TEST_x", "email": "a@b.com", "message": ""}
        r = api.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=20)
        assert r.status_code == 422


class TestSEOFiles:
    def test_robots_is_text(self, api):
        r = api.get(f"{BASE_URL}/robots.txt", timeout=20)
        assert r.status_code == 200
        ct = r.headers.get("content-type", "")
        body = r.text.strip()
        assert "text" in ct.lower() or body.lower().startswith(("user-agent", "sitemap", "#"))
        # must NOT be the HTML shell
        assert "<html" not in body.lower()[:200]

    def test_llms_is_text(self, api):
        r = api.get(f"{BASE_URL}/llms.txt", timeout=20)
        assert r.status_code == 200
        body = r.text.strip()
        assert "<html" not in body.lower()[:200]

    def test_index_html_jsonld(self, api):
        r = api.get(f"{BASE_URL}/", timeout=20)
        assert r.status_code == 200
        html = r.text
        import re, json as _json
        matches = re.findall(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', html, re.DOTALL | re.IGNORECASE)
        assert matches, "No JSON-LD script found"
        for m in matches:
            parsed = _json.loads(m)  # must be valid JSON
            s = _json.dumps(parsed).lower()
            assert "preview.emergentagent.com" not in s
            # phone and email are owner-confirmed; the street address is not yet
            def walk(o):
                if isinstance(o, dict):
                    for k, v in o.items():
                        kl = k.lower()
                        if kl == "telephone":
                            assert v == "+918952027373"
                        if kl == "email":
                            assert v == "info@grihumearthystudio.com"
                        if kl == "address":
                            assert False, "address present in JSON-LD"
                        walk(v)
                elif isinstance(o, list):
                    for x in o:
                        walk(x)
            walk(parsed)
