import os
import glob
import re

html_files = glob.glob('*.html')

# The standard nav template
replacement_nav = """      <div class="nav-links" id="nav-links">
        <a href="index.html"{bosh}>Bosh sahifa</a>
        <a href="courses.html"{kurs}>Kurslar</a>
        <a href="blog.html"{blog}>Blog</a>
        <a href="tools.html"{tools}>Asboblar</a>
        <a href="games.html"{games}>O'yinlar</a>
        <a href="forum.html"{forum}>Forum</a>
      </div>"""

# Standard footer pages template
replacement_footer_pages = """        <div class="footer-col">
          <h4>Sahifalar</h4>
          <ul>
            <li><a href="courses.html">Kurslar</a></li>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="tools.html">Asboblar</a></li>
            <li><a href="games.html">O'yinlar</a></li>
            <li><a href="career.html">Kasb xaritasi</a></li>
            <li><a href="quiz.html">Viktorina</a></li>
          </ul>
        </div>"""

replacement_footer_action = """        <div class="footer-col">
          <h4>Amaliyot</h4>
          <ul>
            <li><a href="ctf.html">CTF Mashqlar</a></li>
            <li><a href="compiler.html">Kod yozish</a></li>
            <li><a href="terminal.html">Terminal</a></li>
            <li><a href="forum.html">Forum</a></li>
            <li><a href="leaderboard.html">Reyting</a></li>
            <li><a href="community.html">Hamjamiyat</a></li>
          </ul>
        </div>"""

for file in html_files:
    if file in ['index.html', 'blog.html', 'quiz.html', 'tools.html', 'games.html', 'career.html', 'dashboard.html', 'community.html', 'certificate.html']:
        continue
        
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Nav replacement
    nav_match = re.search(r'<div class="nav-links" id="nav-links">.*?</div\s*>', content, re.DOTALL)
    if nav_match:
        old_nav = nav_match.group(0)
        
        # Determine active link
        bosh, kurs, blog, tools, games, forum = '', '', '', '', '', ''
        if 'href="index.html" class="active"' in old_nav: bosh = ' class="active"'
        elif 'href="courses.html" class="active"' in old_nav: kurs = ' class="active"'
        elif 'href="forum.html" class="active"' in old_nav: forum = ' class="active"'
        
        # Format the new nav
        new_nav = replacement_nav.format(
            bosh=bosh, kurs=kurs, blog=blog, tools=tools, games=games, forum=forum
        )
        content = content.replace(old_nav, new_nav)
        
    # 2. Footer replacement
    # Replacing the pages section in footer
    pages_match = re.search(r'<div class="footer-col">\s*<h4>Sahifalar</h4>\s*<ul>.*?</ul>\s*</div>', content, re.DOTALL)
    if pages_match:
        content = content.replace(pages_match.group(0), replacement_footer_pages)
        
    # Replacing the courses section with Amaliyot in some files if it exists, or just leave it
    courses_match = re.search(r'<div class="footer-col">\s*<h4>Kurslar</h4>\s*<ul>.*?</ul>\s*</div>', content, re.DOTALL)
    if courses_match:
        content = content.replace(courses_match.group(0), replacement_footer_action)

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Barcha eski sahifalar navigatsiyasi va footeri yangilandi!")
