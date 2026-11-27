"""Generate the downloadable profile from the same source data as the website.
Run node scripts/export-profile.mjs first. Requires reportlab.
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, HRFlowable

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'scripts/profile-data.json').read_text(encoding='utf-8'))
green = colors.HexColor('#254b40')
styles = {
    'title': ParagraphStyle('title', fontName='Times-Roman', fontSize=34, leading=37, textColor=green, spaceAfter=7),
    'h2': ParagraphStyle('h2', fontName='Times-Roman', fontSize=18, leading=21, textColor=green, spaceBefore=12, spaceAfter=7),
    'h3': ParagraphStyle('h3', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=green, spaceAfter=4),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=8.5, leading=12, textColor=colors.HexColor('#343c35'), spaceAfter=5),
    'small': ParagraphStyle('small', fontName='Helvetica', fontSize=7.5, leading=11, textColor=colors.HexColor('#697165'), spaceAfter=6),
}

def p(text, style='body'):
    return Paragraph(text, styles[style])

def footer(canvas, doc):
    canvas.setStrokeColor(colors.HexColor('#d7d9cf'))
    canvas.line(42, 39, 553, 39)
    canvas.setFont('Helvetica', 7)
    canvas.setFillColor(colors.HexColor('#697165'))
    canvas.drawString(42, 27, 'Ajey | Repository-based profile | Updated 28 November 2026')
    canvas.drawRightString(553, 27, str(doc.page))

profile = data['profile']
story = [p('Ajey.', 'title'), p('Applied AI, developer tools, language &amp; embedded systems', 'h3'),
         p('Repository-based profile summary | ' + data['checkedOn'], 'small'),
         p(f'<link href="{profile["github"]}">GitHub: Ajey95</link> &nbsp; / &nbsp; <link href="mailto:{profile["email"]}">{profile["email"]}</link> &nbsp; / &nbsp; <link href="{profile["linkedin"]}">LinkedIn</link>'),
         Spacer(1, 6), HRFlowable(width='100%', thickness=0.6, color=colors.HexColor('#d7d9cf')),
         p(escape(profile['description'])), p('Selected work', 'h2')]
for item in data['projects'][:4]:
    block = [p(escape(item['title']) + ' <font face="Helvetica" size="8"> / ' + escape(item['status']) + '</font>', 'h3'),
             p(escape(item['summary'])), p('<b>Contribution:</b> ' + escape(item['role'])),
             p(f'<link href="{item["source"]}">Read pinned repository evidence ({item["revision"][:7]})</link>', 'small')]
    story.append(KeepTogether(block)); story.append(Spacer(1, 5))
story += [p('Tools & practice', 'h2'), p('TypeScript / JavaScript, Python, React, FastAPI, SQLite, MCP tools, typed validation, provenance, C, STM32, SPI and I2C.'),
          p('Education & community', 'h2'),
          p('Public-profile programmes: B.Tech Computer Science at Amrita Vishwa Vidyapeetham; BS Data Science at IIT Madras. Graduation status is not asserted.'),
          p('Published 2025 activities: Arya Club Technical Lead; Tensor AI Club R&amp;D Core Member; Telugu Transformers course contribution; Charaibeti volunteer content design (March-June 2025). Ongoing appointments are not independently verified.'),
          p(f'<link href="{profile["source"]}">Personal and community information: public GitHub profile</link>', 'small'),
          p('Evidence note', 'h2'), p('This generated summary is based on public repository documentation, not a separately supplied or verified resume. Upstream project test suites and scientific services were not independently rerun for this portfolio. BioGym Arena is a proposal and is not included above as an implemented system.', 'small'),
          p('<link href="https://ajey95.github.io/Portfolio95-V2/">Explore the full portfolio and case studies</link>', 'small')]
doc = SimpleDocTemplate(str(ROOT / 'public/ajey-profile.pdf'), pagesize=(595.28, 841.89), rightMargin=42, leftMargin=42, topMargin=36, bottomMargin=50, title='Ajey - Repository-based profile', author='Ajey Portfolio V2')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print('Wrote public/ajey-profile.pdf')
