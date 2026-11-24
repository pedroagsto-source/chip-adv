"""Lista metadados de um .docx que podem vazar informação (autor, empresa, última edição, comentários).
uso: python3 metadados.py peticao.docx   (só lê o arquivo; não altera nada)"""
import re, sys, zipfile

def campos(path):
    z = zipfile.ZipFile(path); out = {}
    if 'docProps/core.xml' in z.namelist():
        x = z.read('docProps/core.xml').decode('utf-8', 'ignore')
        for tag in ('dc:creator', 'cp:lastModifiedBy', 'dcterms:created', 'dcterms:modified', 'dc:title'):
            m = re.search(rf'<{tag}[^>]*>([^<]*)</{tag}>', x)
            if m and m.group(1).strip(): out[tag] = m.group(1).strip()
    if 'docProps/app.xml' in z.namelist():
        x = z.read('docProps/app.xml').decode('utf-8', 'ignore')
        m = re.search(r'<Company>([^<]*)</Company>', x)
        if m and m.group(1).strip(): out['Company'] = m.group(1).strip()
    if 'word/comments.xml' in z.namelist():
        out['comentários'] = 'existem (word/comments.xml): revise antes de enviar'
    if any(n.startswith('word/media/') for n in z.namelist()):
        out['imagens embutidas'] = sum(1 for n in z.namelist() if n.startswith('word/media/'))
    return out

if __name__ == '__main__':
    for k, v in campos(sys.argv[1]).items():
        print(f'{k}: {v}')
