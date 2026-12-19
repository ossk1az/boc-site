"""Makes the sub-pages of the site from the two home pages:
  * the Russian pages (classes.html, events.html, ...) from ru.html (the Russian home);
  * since 2026-12-19 their English twins (classes.en.html, ...) from index.html (the English home, js/content.en.js).
The same head (styles, counter, fonts), own title/description/canonical, hreflang en/ru of the pair, body data-page=<page>.
js/main.js draws each page from content.pages. Run after a change of the head of ru.html / index.html or of the PAGES
lists, then `node tools/prerender.js`:
  python3 tools/pages.py
The static pages orion / privacy / terms are written by hand in both languages (orion.html + orion.en.html ...).
"""
import os
import re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SITE = "https://ossk1az.github.io/boc-site/"
PAGES = {
    "classes": ("Классы — Воин, Лучник, Маг, Карманник, Убийца, Отравитель",
                "Шесть классов PvP-шарда Ultima Online Bridge of Conflict: готовый набор навыков и снаряжения, сильные и слабые стороны, треугольник силы."),
    "magic": ("Магия классов — Рыцарство, Некромантия, Ниндзюцу",
              "Рыцарство Воина, Некромантия Мага и Ниндзюцу Изгоев на шарде Ultima Online Bridge of Conflict: все заклинания и приёмы, мана, навык, реагенты, правила сервера и советы."),
    "events": ("События — Битва за мост, Осада Британии, подземелье",
               "События шарда Ultima Online Bridge of Conflict: ежедневная Битва за мост в 20:00, еженедельная Осада Британии, подземелье Deceit, Разлом, караваны и праздники."),
    "houses": ("Дома — поселение «Перемирье», участки и готовые дома",
               "Дома на шарде Ultima Online Bridge of Conflict: поселение «Перемирье», участки трёх размеров, свой дом из фундамента или готовый классический дом, цены и картинки."),
    "commands": ("Команды игрока",
                 "Все команды игрока на сервере Ultima Online Bridge of Conflict: события, рейтинг, дуэли, бой, жесты - для макросов и кнопок."),
    "rules": ("Правила и частые вопросы",
              "Правила сервера Ultima Online Bridge of Conflict: смерть и долг, честная игра, ответы на частые вопросы новичков."),
    "updates": ("Обновления сервера",
                "Все обновления PvP-шарда Ultima Online Bridge of Conflict: новые события, классы, баланс, лаунчер."),
    "stats": ("Статистика сервера — онлайн, рейтинг, кампания",
              "Bridge of Conflict прямо сейчас: онлайн, Битва за мост, фракции, кампания недели, рейтинг сезона, дуэли, подземелье и осада."),
}
PAGES_EN = {
    "classes": ("Classes - Warrior, Archer, Mage, Pickpocket, Assassin, Poisoner",
                "The six classes of the Ultima Online PvP shard Bridge of Conflict: a ready set of skills and gear, strengths and weaknesses."),
    "magic": ("Class magic - Chivalry, Necromancy, Ninjitsu",
              "Chivalry of the Warrior, Necromancy of the Mage and Ninjitsu of the Outcasts on the Ultima Online shard Bridge of Conflict: every spell and move, mana, skill, reagents, the shard rules and tips."),
    "events": ("Events - Battle for the Bridge, Siege of Britain, dungeon",
               "Events of the Ultima Online shard Bridge of Conflict: the daily Battle for the Bridge at 20:00 Kyiv time, the weekly Siege of Britain, the Deceit dungeon, the Rift, caravans and holidays."),
    "houses": ("Houses - the Truce settlement, plots and ready houses",
               "Houses on the Ultima Online shard Bridge of Conflict: the Truce settlement, plots of three sizes, your own house from a foundation or a classic ready house, prices and pictures."),
    "commands": ("Player commands",
                 "Every player command of the Ultima Online server Bridge of Conflict: events, rating, duels, combat, gestures - for macros and hotkeys."),
    "rules": ("Rules and FAQ",
              "The rules of the Ultima Online server Bridge of Conflict: death and debt, fair play, answers to the frequent questions of newcomers."),
    "updates": ("Server updates",
                "Every update of the Ultima Online PvP shard Bridge of Conflict: new events, classes, balance, the launcher."),
    "stats": ("Server statistics - online, rating, campaign",
              "Bridge of Conflict right now: online, the Battle for the Bridge, factions, the campaign of the week, the season rating, duels, the dungeon and the siege."),
}


def base(name):
    src = open(os.path.join(ROOT, name), encoding="utf-8").read()
    src = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', "", src)  # each page gets the links of its own pair
    for tag in ("header", "main", "footer"):  # drop the prerendered copy of the home page
        src = re.sub(r'(<%s[^>]*id="%s"[^>]*>).*?(</%s>)' % (tag, tag, tag), r"\1\2", src, flags=re.S)
    src = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', "", src, flags=re.S)  # the game card: home only
    src = re.sub(r'\s*<meta name="keywords"[^>]*>', "", src)
    return src


def make(src, page, title, desc, url, alts, redirect):
    h = src
    full = "%s | Bridge of Conflict" % title
    h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % full, h, flags=re.S)
    h = re.sub(r'(<meta name="description" content=")[^"]*', r"\g<1>" + desc, h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', r"\g<1>" + full, h)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*', r"\g<1>" + desc, h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', r"\g<1>" + url, h)
    h = re.sub(r'(<link rel="canonical" href=")[^"]*', r"\g<1>" + url, h)
    h = re.sub(r'(<link rel="canonical"[^>]*>)', lambda m: m.group(1) + alts, h)
    h = re.sub(r"<body[^>]*>", '<body data-page="%s">' % page, h)
    h = re.sub(r"<noscript>.*?</noscript>", "<noscript>\n    <div class=\"noscript\"><h1>%s</h1><p>%s</p></div>\n  </noscript>" % (title, desc), h, flags=re.S)
    h = h.replace("<!-- Подтверждение прав в Google Search Console: вставьте код сюда -->\n", "")
    if redirect:  # the English home sends a visitor who chose RU to ru.html - here to the Russian twin of this page
        h = h.replace("location.replace('ru.html'+location.hash)", "location.replace('%s.html'+location.hash)" % page)
        h = h.replace("index.html?lang=en stays here", "?lang=en stays here")
    return h


def main():
    ru, en = base("ru.html"), base("index.html")
    for page in PAGES:
        alts = ('\n  <link rel="alternate" hreflang="en" href="%s%s.en.html">'
                '\n  <link rel="alternate" hreflang="ru" href="%s%s.html">'
                '\n  <link rel="alternate" hreflang="x-default" href="%s%s.en.html">') % (SITE, page, SITE, page, SITE, page)
        t, d = PAGES[page]
        open(os.path.join(ROOT, page + ".html"), "w", encoding="utf-8").write(make(ru, page, t, d, SITE + page + ".html", alts, False))
        t, d = PAGES_EN[page]
        open(os.path.join(ROOT, page + ".en.html"), "w", encoding="utf-8").write(make(en, page, t, d, SITE + page + ".en.html", alts, True))
        print(page + ".html + " + page + ".en.html")


if __name__ == "__main__":
    main()
