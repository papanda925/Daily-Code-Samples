from html.parser import HTMLParser
from pathlib import Path
class Scan(HTMLParser):
 def __init__(self): super().__init__();self.ids=set();self.links=[];self.labels=[];self.tags=[];self.external=[]
 def handle_starttag(self,t,a):
  d=dict(a);self.tags.append(t)
  if 'id' in d: assert d['id'] not in self.ids;self.ids.add(d['id'])
  if t=='a' and 'href' in d:self.links.append(d['href'])
  if t=='label':self.labels.append(d['for'])
  if 'src' in d and d['src'].startswith(('https:','http:','//')):self.external.append(d['src'])
for p in [Path('concepts/html5-feature-map-lab/practice.html'),Path('docs/demos/html5-feature-map-lab/index.html')]:
 s=Scan();s.feed(p.read_text());assert all(x[1:] in s.ids for x in s.links if x.startswith('#'));assert all(x in s.ids for x in s.labels);assert all(t in s.tags for t in ['header','nav','main','fieldset','details','summary','figure','figcaption']);assert 'form' not in s.tags;assert not s.external
print('2 HTML files, 10 structural checks')
