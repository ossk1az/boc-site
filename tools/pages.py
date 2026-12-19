"""Makes the sub-pages of the site (classes.html, events.html, ...) from ru.html (the Russian home; index.html is the
English home since 2026-12-19): the same head (styles, counter,
fonts), own title/description/canonical, body data-page=<page>. js/main.js draws each page from content.pages.
Run after a change of the head of ru.html or of the PAGES list, then `node tools/prerender.js`:
  python3 tools/pages.py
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


def main():
    src = open(os.path.join(ROOT, "ru.html"), encoding="utf-8").read()
    src = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', "", src)  # the language versions: the two home pages only
    for tag in ("header", "main", "footer"):  # drop the prerendered copy of the home page
        src = re.sub(r'(<%s[^>]*id="%s"[^>]*>).*?(</%s>)' % (tag, tag, tag), r"\1\2", src, flags=re.S)
    src = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', "", src, flags=re.S)  # the game card: home only
    src = re.sub(r'\s*<meta name="keywords"[^>]*>', "", src)
    for page, (title, desc) in PAGES.items():
        h = src
        full = "%s | Bridge of Conflict" % title
        h = re.sub(r"<title>.*?</title>", "<title>%s</title>" % full, h, flags=re.S)
        h = re.sub(r'(<meta name="description" content=")[^"]*', r"\g<1>" + desc, h)
        h = re.sub(r'(<meta property="og:title" content=")[^"]*', r"\g<1>" + full, h)
        h = re.sub(r'(<meta property="og:description" content=")[^"]*', r"\g<1>" + desc, h)
        h = re.sub(r'(<meta property="og:url" content=")[^"]*', r"\g<1>" + SITE + page + ".html", h)
        h = re.sub(r'(<link rel="canonical" href=")[^"]*', r"\g<1>" + SITE + page + ".html", h)
        h = re.sub(r"<body[^>]*>", '<body data-page="%s">' % page, h)
        h = re.sub(r"<noscript>.*?</noscript>", "<noscript>\n    <div class=\"noscript\"><h1>%s</h1><p>%s</p></div>\n  </noscript>" % (title, desc), h, flags=re.S)
        h = h.replace("<!-- Подтверждение прав в Google Search Console: вставьте код сюда -->\n", "")
        open(os.path.join(ROOT, page + ".html"), "w", encoding="utf-8").write(h)
        print(page + ".html")


if __name__ == "__main__":
    main()
