"""Verify the public edition using only the Python standard library."""
import json
import re
from pathlib import Path
from references import prefix

ROOT = Path(__file__).resolve().parents[1]

def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return path.read_text(encoding='utf-8')


def check_link(doc, target):
    if target.startswith(('http:', 'https:', 'mailto:')):
        return
    name, _, anchor = target.partition('#')
    path = (doc.parent / name).resolve() if name else doc
    require(path.is_relative_to(ROOT) and path.is_file(), f'{doc}: {target}')
    if anchor:
        require(f'name="{anchor}"' in read(path), f'Missing anchor: {target}')


def check():
    zh, en = (json.loads(read(ROOT / f'prompts{suffix}.json')) for suffix in ('', '.en'))
    ids = [row['id'] for row in zh]
    require(len(ids) == len(set(ids)), 'Duplicate scene ID')
    require(ids == [row['id'] for row in en], 'ID order differs')
    for doc in [ROOT / 'LICENSE', *ROOT.rglob('*.md'), ROOT / 'prompts.en.json']:
        content = read(doc)
        if not doc.name.endswith('.zh-CN.md'):
            require(not re.search(r'[\u3400-\u9fff\u3000-\u303f\uff01-\uff60]', content),
                    f'Localize all content in {doc}')
        if doc.suffix == '.md':
            for target in re.findall(r'\]\(([^)]+)\)', content):
                check_link(doc, target)
    for data, suffix in [(en, '.md'), (zh, '.zh-CN.md')]:
        home = read(ROOT / ('README' + suffix))
        categories = set(re.findall(r'\]\((docs/[A-Za-z]+(?:\.zh-CN)?\.md)\)', home))
        pages = ''.join(read(ROOT / name) for name in categories)
        for row in data:
            key = row['id']
            source = prefix(key, data is zh)
            require(row['prompt'].startswith(source), f'Wrong reference: {key}')
            for link in re.findall(r'https://github.com/[^\s]+',source):
                require(f']({link})' in pages, f'Missing source link: {key}')
            require(f'name="{key}"' in pages and row['prompt'] in pages, f'Stale docs: {key}')
    for a, b in zip(zh, en, strict=True):
        key = a['id']
        require(a['colors'] == b['colors'], f'Palette: {key}')
        require(re.findall(r'#[a-fA-F0-9]{6}', a['prompt']) == re.findall(r'#[a-fA-F0-9]{6}', b['prompt']), f'Color tokens: {key}')
        files = [p for p in (ROOT / 'images').glob(key + '.*') if p.suffix in ('.jpg', '.webp')]
        require(len(files) == 1, f'Expected one preview: {key}')
        sig = files[0].read_bytes()[:12]
        require(sig.startswith(b'\xff\xd8\xff') or (sig[:4] == b'RIFF' and sig[8:] == b'WEBP'), key)
    modules = list((ROOT / 'src').rglob('*.js'))
    for module in modules:
        body = re.sub(r'/\*.*?\*/', '', read(module), flags=re.S)
        for target in re.findall(r'''(?:\bfrom\s*|\bimport\s*\(\s*)['"](\.[^'"]+\.js)['"]''', body):
            check_link(module, target)
    print(f'OK: {len(ids)} scenes in both languages, previews, links and {len(modules)} JS files')


if __name__ == '__main__':
    check()
