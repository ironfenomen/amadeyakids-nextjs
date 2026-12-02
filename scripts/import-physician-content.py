"""Rebuild branch profiles from reviewed, physician-specific records. Run outside public/.

The roster is keyed by site and doctor ID. Its URL, identity, primary service and contacts
must come from the publication register. Offers and practice use the same two keys.
Qualifications describe the person. Only verified local roles are listed in the page header.
"""
from datetime import date
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse


def load(path):
    return json.loads(Path(path).read_text())


def role(name):
    name = name.lower().strip()
    return {"лор": "оториноларинголог", "детский лор": "детский оториноларинголог",
            "врач узи": "врач ультразвуковой диагностики",
            "детский врач узи": "детский врач ультразвуковой диагностики"}.get(name, name)


def unique_roles(roles):
    return list(dict.fromkeys(role(item) for item in roles if item))


def published_reviews(reviews, profile_url):
    doctor_path = urlparse(profile_url).path.rstrip("/") + "/"
    result = []
    seen = set()
    for review in reviews:
        source = urlparse(review["source"])
        if (source.scheme != "https" or source.hostname != "prodoctorov.ru"
                or not (source.path.rstrip("/") + "/").startswith(doctor_path)):
            raise ValueError("Unexpected review source")
        date.fromisoformat(review["date"])
        public = {field: review[field] for field in ("author", "date", "source")}
        if not public["author"].strip():
            raise ValueError("Missing public byline")
        if review.get("sections"):
            public["sections"] = [{k: section[k] for k in ("label", "text")} for section in review["sections"]]
            text = "\n".join(section["text"] for section in public["sections"])
        else:
            text = review["text"]
            public["text"] = text
        identity = (public["author"], public["date"], text)
        if not text.strip() or identity in seen:
            raise ValueError("Empty or repeated review")
        seen.add(identity)
        result.append(public)
    return result


def profile(base, placement, branch, practice, person, directory):
    if (base["name"] != branch["name"] or base["name"] != placement["name"]
            or branch["url"] != placement["url"] or base["path"] != urlparse(branch["url"]).path
            or base["booking"] != placement["booking"]):
        raise ValueError(f"Different doctor, address or booking URL for {placement['url']}")
    consultations, procedures, keys = [], [], set()
    for offer in branch["offers"]:
        key = "service-" + str(offer["serviceId"])
        if key in keys or not offer.get("source") or not offer["label"]:
            raise ValueError(f"Unverified or duplicate service: {placement['url']} {key}")
        keys.add(key)
        price, minutes = offer["price"], offer["minutes"]
        if (price is not None and price <= 0) or (minutes is not None and minutes <= 0):
            raise ValueError(f"Invalid price/duration for {key}")
        entry = dict(key=key, specialty=role(offer["role"]) if offer["role"] else "", label=offer["label"],
                     visitType=offer["visitType"] or "", age=offer["age"] or "",
                     price=price, minutes=minutes)
        (consultations if offer["kind"] == "consultation" else procedures).append(entry)
    for item in branch.get("unpricedConsultations", []):
        if not item["source"] or not item["label"]:
            raise ValueError(f"Unverified unpriced consultation: {placement['url']}")
        consultations.append(dict(key="consultation-" + str(len(consultations) + 1),
                                  specialty=role(item["role"]), label=item["label"], visitType="",
                                  age=item["age"] or "", price=None, minutes=None))
    primary = "service-" + str(placement["primary"])
    specialties = unique_roles(branch["localRoles"])
    if not specialties:
        raise ValueError(f"No verified local specialty for {placement['url']}")
    qualifications = unique_roles(specialties + person)
    if primary not in keys:
        primary = next((entry["key"] for entry in consultations if entry["visitType"] != "repeat"), None)
        if primary is None and procedures:
            primary = procedures[0]["key"]
    required = ("name", "path", "photo", "profile", "booking", "age", "experience", "education")
    # The existing support-program page imports these two fields to quote its
    # own programme. The profile page uses the complete branch arrays below.
    required += ("specialty", "service")
    doc = {field: base[field] for field in required}
    if "position" in base:
        doc["position"] = base["position"]
    if "placementAge" in branch:
        doc["age"] = branch["placementAge"] or ""
    directions = [dict(href=url, title=label) for roles, url, label in directory
                  if set(specialties).intersection(roles)]
    doc.update(summary=practice.get("summary", ""), directions=directions,
               consultationNotes=practice.get("consultationNotes", []), qualifications=qualifications, specialties=specialties,
               practice=practice["groups"], consultations=consultations, procedures=procedures,
               featured=primary, reviews=published_reviews(practice["reviews"], base["profile"]))
    if practice.get("preparation"):
        doc["preparation"] = practice["preparation"]
    return doc


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("source", "output", "roster", "offers", "practice", "qualifications", "directions"):
        parser.add_argument("--" + name, type=Path, required=True)
    parser.add_argument("--site", choices=["adult", "kids"], required=True)
    parser.add_argument("--doctor", help="Limit to one doctor during editorial preview")
    args = parser.parse_args()
    roster = load(args.roster)[args.site]
    offers = load(args.offers)[args.site]
    practice = load(args.practice)[args.site]
    qualifications = load(args.qualifications)
    args.output.mkdir(parents=True, exist_ok=True)
    directory = load(args.directions)[args.site]
    docs = []
    for doctor, placement in roster.items():
        if args.doctor and doctor != args.doctor:
            continue
        if placement.get("dedicatedPage"):
            continue
        name = urlparse(placement["url"]).path.rstrip("/").rsplit("/", 1)[-1] + ".json"
        base = load(args.source / name)
        doc = profile(base, placement, offers[doctor], practice[doctor], qualifications[doctor], directory)
        docs.append((name, json.dumps(doc, ensure_ascii=False, indent=2) + "\n"))
    for name, body in docs:
        (args.output / name).write_text(body)


if __name__ == "__main__":
    main()
