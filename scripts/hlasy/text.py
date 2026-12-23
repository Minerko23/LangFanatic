"""Úprava německého textu pro namluvení: čísla, ceny, časy a zkratky slovy."""
import re
from num2words import num2words

LET = dict(A="Ah", B="Beh", C="Zeh", D="Deh", E="Eh", F="Eff", G="Geh", H="Hah", I="Ih", K="Kah", L="Ell", M="Emm",
           N="Enn", O="Oh", P="Peh", Q="Kuh", R="Err", S="Ess", T="Teh", U="Uh", V="Vau", W="Weh", X="Ix")
WORDS = {"WLAN": "Wehlahn", "PIN": "Pinn", "IBAN": "Ihban", "WG": "Weh Geh", "BAMF": "Bamf", "SIM": "Simm", "TÜV": "Tüff", "GB": "Gigabyte", "QR": "Kuh-Err"}
MONTHS = "Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember"


def n(x):
    return num2words(int(x), lang="de")


def year(x):
    x = int(x)
    return n(x // 100) + "hundert" + (n(x % 100) if x % 100 else "") if 1100 <= x < 2000 else n(x)


def ordn(x, end):
    w = num2words(int(x), lang="de", to="ordinal")
    return re.sub(r"(te|ste)$", lambda m: m[0], w) + end


def digits(s):
    return " ".join(n(c) for c in s if c.isdigit())


def spell(s):
    return "-".join(LET.get(c, c) for c in s)


def euro(m):
    a, b = m[1].replace(".", ""), m[2]
    return ("ein" if a == "1" else n(a)) + " Euro " + (n(b) if int(b) else "")


def norm(t):
    t = re.sub(r"\(.*?\)", "", t)
    t = re.sub(r"\s*/\s*", ", ", t).replace("CO₂", "Zeh-Oh-zwei").replace("+ Gen.", "")
    t = re.sub(r"\s*(…|\.\.\.)\s*$", ".", t.strip())
    t = re.sub(r"\s*(…|\.\.\.)\s*(?=[.?!,])", "", t)
    t = re.sub(r"\s*(…|\.\.\.)\s*", ", ", t)
    t = re.sub(r"[„“”‚‘\"]", "", t).replace("Dr.", "Doktor")
    # konkrétní zápisy: spisové značky, kódy, IBAN, telefonní čísla
    t = re.sub(r"\bDE12 3456 7890", "Deh-Eh, " + digits("12") + ", " + digits("3456") + ", " + digits("7890"), t)
    t = re.sub(r"\bHR-4471-23", "Hah-Err, " + digits("4471") + ", " + digits("23"), t)
    t = re.sub(r"\b4471-X", digits("4471") + " Ix", t)
    t = re.sub(r"\b45-2210-B", digits("45") + ", " + digits("2210") + ", Beh", t)
    t = re.sub(r"\b\d(-\d){2,}\b", lambda m: digits(m[0]), t)
    t = re.sub(r"\b(0\d{3}) (\d{6,7})\b", lambda m: digits(m[1]) + ", " + digits(m[2]), t)
    t = re.sub(r"\b\d{5,}\b", lambda m: digits(m[0]), t)
    t = re.sub(r"\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b", lambda m: ordn(m[1], "r") + " " + ordn(m[2], "r") + " " + year(m[3]), t)
    t = re.sub(r"\b(\d{1,3}) (\d{3}) (?=[A-Z])", r"\1\2 ", t)
    t = re.sub(r"\b(\d{1,3})\.(\d{3})\b", r"\1\2", t)
    t = re.sub(r"\b(\d+),(\d\d) Euro", euro, t)
    t = re.sub(r"\b(\d+),(\d\d) Meter", lambda m: ("ein" if m[1] == "1" else n(m[1])) + " Meter " + n(m[2]), t)
    t = re.sub(r"\b(\d+),(\d+)\b", lambda m: n(m[1]) + " Komma " + digits(m[2]), t)
    t = re.sub(r"\b(\d{1,2}):(\d\d)( Uhr)?", lambda m: ("ein" if m[1] == "1" else n(m[1])) + " Uhr " + (n(m[2]) if int(m[2]) else ""), t)
    # řadové číslovky: „am 5. Mai“, „der 12.,“, „die 3. Straße“
    t = re.sub(r"\b([Dd]er) (\d{1,2})\.(?=,| [A-ZÄÖÜ])", lambda m: m[1] + " " + ordn(m[2], ""), t)
    t = re.sub(r"\b(\d{1,2})\.(?=,| (%s)\b)" % MONTHS, lambda m: ordn(m[1], "n"), t)
    t = re.sub(r"\b1 (?=Euro|Kilo|Liter|Uhr|Meter|Gramm)", "ein ", t)
    t = re.sub(r"\b([A-Z])(\d+)([A-Z]?)\b", lambda m: LET[m[1]] + " " + n(m[2]) + (" " + LET[m[3]] if m[3] else ""), t)
    t = re.sub(r"\b(\d+)([A-Z])\b", lambda m: n(m[1]) + " " + LET[m[2]], t)
    t = re.sub(r"\b(1[1-9]\d\d)\b(?! (Euro|Kunden|Kronen))", lambda m: year(m[1]), t)
    t = re.sub(r"\d+", lambda m: n(m[0]), t)
    for k, v in WORDS.items():
        t = re.sub(r"\b%s\b" % k, v, t)
    t = re.sub(r"\b[A-ZÄÖÜ]{2,}\b", lambda m: spell(m[0]), t)
    t = re.sub(r"Größe M\b", "Größe Emm", t).replace("USB-C", "USB-Zeh").replace("-C.", "-Zeh.")
    # samotná písmena (hláskování, velikosti), ale ne E-Mail, U-Bahn
    t = re.sub(r"\b[A-Z](-[A-Z]){2,}\b", lambda m: ", ".join(LET.get(c, c) for c in m[0].split("-")), t)
    t = re.sub(r"\b[A-Z]\b(?!-[A-ZÄÖÜ][a-zäöü])", lambda m: LET.get(m[0], m[0]), t)
    t = re.sub(r"([.!?])\s*,", r"\1", t)
    t = re.sub(r"\s+", " ", t).strip(" ,:")
    t = re.sub(r"\s+([.,!?])", r"\1", t)
    t = re.sub(r":\s*\.$", ".", t)
    t = re.sub(r"(^|[.!?] )([a-zäöü])", lambda m: m[1] + m[2].upper(), t)
    return t if re.search(r"[.!?]$", t) else t + "."
