import os
import glob
import re

html_files = glob.glob('*.html')

# Yangi, to'liq menyu shabloni
replacement_nav = """      <div class="nav-links" id="nav-links">
        <a href="index.html"{bosh}>Bosh sahifa</a>
        <a href="courses.html"{kurs}>Kurslar</a>
        <a href="blog.html"{blog}>Blog</a>
        <a href="tools.html"{tools}>Asboblar</a>
        <a href="games.html"{games}>O'yinlar</a>
        <a href="roadmap.html"{roadmap}>Kasb xaritasi</a>
        <a href="forum.html"{forum}>Forum</a>
        <a href="leaderboard.html"{leader}>Reyting</a>
        <a href="premium.html"{premium} style="color: var(--accent-blue); font-weight: bold; text-shadow: 0 0 10px var(--accent-blue);">💎 Premium</a>
      </div>"""

for file in html_files:
    # Faqat navbar mavjud bo'lgan fayllarni yangilaymiz
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    nav_match = re.search(r'<div class="nav-links" id="nav-links">.*?</div\s*>', content, re.DOTALL)
    if nav_match:
        old_nav = nav_match.group(0)
        
        # Qaysi sahifa faolligini aniqlash (Active class)
        bosh, kurs, blog, tools, games, roadmap, forum, leader, premium = '', '', '', '', '', '', '', '', ''
        
        if file == 'index.html': bosh = ' class="active"'
        elif file == 'courses.html': kurs = ' class="active"'
        elif file == 'blog.html': blog = ' class="active"'
        elif file == 'tools.html': tools = ' class="active"'
        elif file == 'games.html': games = ' class="active"'
        elif file == 'roadmap.html': roadmap = ' class="active"'
        elif file == 'forum.html': forum = ' class="active"'
        elif file == 'leaderboard.html': leader = ' class="active"'
        elif file == 'premium.html': premium = ' class="active"'
        
        # Yangi menyuni joylashtirish
        new_nav = replacement_nav.format(
            bosh=bosh, kurs=kurs, blog=blog, tools=tools, 
            games=games, roadmap=roadmap, forum=forum, 
            leader=leader, premium=premium
        )
        
        new_content = content.replace(old_nav, new_nav)
        
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Yangilandi: {file}")

print("\nBarcha sahifalardagi navigatsiya menyusi MUVOFAQQIYATLI yangilandi!")
