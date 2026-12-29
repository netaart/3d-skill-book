"""Curated source pointers, not an assertion that every hosted model ships here.

Run `python3 tools/references.py` after changing the mapping. Pin links to the
commit containing the reviewed source. Update REVISION if the modules change.
"""
from pathlib import Path
from functools import cache
import json
import re

ROOT = Path(__file__).resolve().parents[1]
REVISION = '22120cf5017e246a5b6ee0591c952ad3c391ab9e'
BASE = f'https://github.com/netaart/3d-skill-book/blob/{REVISION}/src/'
RUNNABLE = {'mini', 'pixel', 'autumn', 'cel', 'rubber', 'clay', 'works-portal'}
# Starbell entries 51–65 reuse these exact prompts. Keep the references identical.
ALIASES = {f'starbell-{i}': key for i, key in enumerate(
    'paper works-laststar house-fungi pastel house-ginger works-canyon house-cream '
    'house-wood pencil wash illustration house-pearl sketch house-petal lowpoly'.split(), 51)}

# Each token names a module and the actual declaration to inspect. @ indicates
# a top-level source file. Numbers are Starbell IDs, not array positions.
GROUPS = '''
mini tower.campanile lens.lens
pixel print.printPixel lens.lens
autumn kit.season village.village
cel media.celRamp village.village
rubber rubberTown.rubberTown chorus.pulse reel.rubberReel
clay clayTown.clayTown clayTown.clayBoat atlasPigments.clayPrint
works-portal sandCity101.sandCity caravan139.caravan139
works-slack coastal.bedTile studio95.coast95
hades harbour81.harbour81 harbour81.editions81
hifirush atlas77.newWorld palette77/list.atlas
alanwake weather83.weather83 night88.nightCues bolt101.cloudFlash118
inside harbour81.harbour81 atmosphere.applyLight
clair atlas77.newWorld palette77/oil.impasto
lumen halation144.halation halation144.scatter144
house-ice material100.handMade snow109.snow109
lab-vangogh studio95.swirls95 studio95.bristle95
etch north118.blockprint118 ink-textures.inkPaperTexture
lab-phosphor folio.screenDabs halation144.halation
pottery plates128.plate128 material100.handMade
lab-snowglobe studio95.dome95 snow109.snow109
works-inktide plates128.plate128 coastal.swell
inkbound scroll.scroll ink-textures.inkBrushTexture
neon print.printPixel atlasPigments.neonSky
house-cream paperPlate.paperFinish material100.handMade
award-control plates128.plate128 sunlight101.sunHarbour
house-gummy material100.handMade kit.Batch
lab-twotone plates128.plate128 harbour81.plate81
house-moss banks.banks trees/canopy162.shoreTree
sayonara harbour81.harbour81 halation144.halation
house-porcelain plum106.plumPrint studio95.finish95
glow halation144.scatter144 echo.echoes
botw palette77/aw-botw/strokes.makeStrokeTexture atlas77.newWorld
lab-godray sunlight101.sunHarbour sunlight101.visibility101
expression atlas77.newWorld palette77/oil.impasto
paper paperPlate.paperFinish ink-textures.inkPaperTexture
works-canyon kit.Batch atmosphere.applyLight
coarse print.printPixel print.palette
travel folio101.drawing101 north118.blockprint118
house-fungi trees/canopy162.shoreTree halation144.halation
lab-lacquer material100.handMade gild128.goldLeaf
hd2d print.printPixel lens.lens
lab-blueink folio101.drawing101 ink-textures.inkBrushTexture
disco palette77/oil.impasto atlas77.newWorld
gothic spire.roof folio101.drawing101
house-wood tower.campanile kit.Batch
works-switch product98.productMaterials product98.productShot
sky-regatta airMail.airMail atmosphere.ranges
pastel gouache.gMark ink-textures.inkPaperTexture
wukong ranges112.ranges112 atmosphere.applyLight
surf coastal.bowWave harbour81.plate81
polar-fjord north118.fjord118 north118.veil118
bold folio101.dusk101 harbour81.plate81
bit8 print.palette print.printPixel
lab-dreamcore coastal.bedTile material100.handMade
lab-bodycam lens.lens reel.emulsion87
genesisnoir harbour81.harbour81 gild128.goldLeaf
folio-wool material100.cloth100 material100.handMade
night media.medium night88.lampPools
harold village.village atlas77.newWorld
field gouache.gMark folio101.drawing101
cocoon kit.Batch atlas77.newWorld
vector folio101.drawing101 halation144.halation
house-pearl spire.roof halation144.halation
papetura paperPlate.paperFinish ink-textures.inkPaperTexture
house-stained studio95.finish95 folio101.lead101
illustration north118.blockprint118 ink-textures.inkPaperTexture
voxel kit.Batch profile.ridge
neva harbour81.harbour81 gouache.gRamp
retro print.printPixel folio101.indexed101
award-artful atlasPigments.neonSky bolt101.cloudFlash118
lab-bamboo material100.handMade kit.Batch
obradinn harbour81.plate81 harbour81.cell81
works-holo harmonies136.harmony136 resolve94.collection94
ghost trees/canopy162.shoreTree atmosphere.ranges
house-petal clayTown.clayTown trees/toys.clayTree
works-laststar coastal.swell plates128.plate128
nine-pattern echo.resonance print.ramp
southmidnight village.village atlas77.newWorld
ittakestwo workshop.planter village.village
hauntii echo.echoes halation144.halation
sketch workshop.planter gouache.gMark
psychonauts rubberTown.rubberTown atlas77.newWorld
hyperlight print.palette print.printPixel
works-gameboy print.palette folio101.indexed101
lowpoly profile.ridge kit.Batch
drama atmosphere.applyLight night88.lampPools
ink sumiLand.rulerWall sumiLand.wetRidge ink-textures.inkPaperTexture
works-bluehour studio95.lamps95 studio95.finish95
firewatch harbour81.harbour81 atmosphere.ranges
paint gouache.gMark media.medium
jiangnan scroll.scroll ink-textures.inkBrushTexture
house-ginger paperPlate.paperFinish kit.Batch
ds2 weather83.shower83 atlas77.newWorld
pencil ink-textures.inkPaperTexture folio101.drawing101
works-railway atmosphere.ranges folio101.dusk101
concretegenie weather83.weather83 halation144.halation
wash gouache.gMark gouache.gRamp
manuscript gild128.manuscriptFrame gild128.goldLeaf
house-quilt material100.cloth100 material100.handMade
award-kentucky plates128.visibility139 sunlight101.sunHarbour
01 media.celRamp trees/canopy162.shoreTree
02 sumiLand.wetRidge ink-textures.inkBrushTexture
03 harbour81.plate81 folio101.dusk101
04 kit.Batch profile.ridge
05 kit.Batch media.celRamp
06 quay.land coastal.shoreline
07 sandCity101.sandCity coastal.bedTile
08 echo.echoes halation144.halation
09 trees/canopy162.shoreTree night88.lampPools
10 spire.roof kit.Batch
11 atmosphere.ranges profile.stairHeight
12 village.village media.medium
13 sumiLand.rulerWall ink-textures.inkBrushTexture
14 sunlight101.sunHarbour halation144.scatter144
15 print.printPixel spire.roof
16 trees/canopy162.shoreTree gouache.gMark
17 gouache.gRamp ink-textures.inkPaperTexture
18 folio101.lead101 studio95.finish95
19 palette77/oil.impasto trees/canopy162.shoreTree
20 tower.campanile kit.Batch
21 quay.land sunlight101.visibility101
22 atmosphere.applyLight sumiLand.wetRidge
23 village.village sunlight101.sunHarbour
24 profile.stairHeight night88.lampPools
25 echo.resonance halation144.halation
26 print.printPixel atlasPigments.neonSky
27 north118.blockprint118 atmosphere.ranges
28 kit.Batch material100.handMade
29 halation144.scatter144 coastal.shoreline
30 gild128.goldLeaf material100.handMade
31 profile.stairHeight halation144.halation
32 shops.dress workshop.planter
33 north118.blockprint118 folio101.drawing101
34 profile.ridge profile.ground
35 clayTown.clayTown trees/toys.clayTree
36 trees/canopy162.shoreTree halation144.halation
37 trees/canopy162.shoreTree night88.lampPools
38 ink-textures.inkBrushTexture sumiLand.rulerWall
39 quay.land print.printPixel
40 village.village lens.lens
41 profile.stairHeight sunlight101.sunHarbour
42 kit.Batch village.village
43 spire.roof night88.lampPools
44 dockCraft.dockCargo airMail.airMail
45 shops.dress airMail.airMail
46 sunlight101.sunHarbour folio101.dusk101
47 sunlight101.visibility101 atmosphere.applyLight
48 caravan139.height139 sandCity101.sandCity
49 atmosphere.ranges north118.blockprint118
50 dockCraft.mooring night88.lampPools
'''


def mapping():
    result = {}
    for line in GROUPS.strip().splitlines():
        key, *modules = line.split()
        if key.isdigit():
            key = 'starbell-' + key
        if key in result:
            raise ValueError(key)
        result[key] = modules
    return result


MODULES = mapping()


@cache
def pointer(token):
    module, symbol = token.split('.')
    path = (module[1:] if module.startswith('@') else 'world/' + module) + '.js'
    lines = (ROOT / 'src' / path).read_text(encoding='utf8').splitlines()
    declaration = re.compile(r'^(?:export )?(?:const|class|function|vec[234]|float|void) ' + re.escape(symbol) + r'\b')
    for n, line in enumerate(lines, 1):
        if declaration.match(line):
            return f'{symbol}: {BASE}{path}#L{n}'
    raise ValueError(f'Unknown source declaration: {token}')


def prefix(key, zh):
    key = ALIASES.get(key, key)
    modules = MODULES[key].copy()
    if key not in ALIASES.values() and not key.startswith('starbell-') and key not in {'clay','rubber','works-portal','mini'}:
        modules.append('tower.campanile')
    if key in RUNNABLE:
        lead = (f'实现前先读可运行示例（?model={key}）。按下面的入口复用建模与渲染代码，' if zh else
                f'Before implementing, inspect the runnable example (?model={key}). Reuse its geometry and rendering code as appropriate. ')
        modules.insert(0, '@scene.createViewer')
    else:
        lead = ('实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，' if zh else
                'Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. ')
    lead += ('机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。' if zh else
             'Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.')
    return lead + '\n' + '\n'.join(pointer(t) for t in modules + ['@camera.frame']) + '\n\n'


if __name__ == '__main__':
    for zh, name in [(True, 'prompts.json'), (False, 'prompts.en.json')]:
        path = ROOT / name
        data = json.loads(path.read_text(encoding='utf8'))
        assert set(MODULES) | set(ALIASES) == {x['id'] for x in data}
        for row in data:
            original = row['prompt']
            if 'github.com/netaart/3d-skill-book/blob/' in original.partition('\n\n')[0]:
                original = original.split('\n\n', 1)[1]
            row['prompt'] = prefix(row['id'], zh) + original
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', encoding='utf8')
