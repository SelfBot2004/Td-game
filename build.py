"""Offline compiler for Riftwatch. The game and its art ship in index.html."""
import json,random,math,pathlib
# Names and the landmark prop for each sector. Routes can be overridden in cell coordinates.
THEMES=[
 [('Slag Quarry',10),('Hot Freight',14),('Ember Wreck',12),('Furnace Keep',13)],
 [('Whiteout Relay',11),('Glacier Vault',17),('Cold Storage',16),('Polar Beacon',18)],
 [('Glass Orchard',15),('Bone Grove',19),('Vinefall Station',11),('Rootbound Ruin',17)],
 [('Dry Well',16),('Spine Dunes',19),('Dust Convoy',14),('Red Pit',10)],
 [('Prism Array',11),('Geode Gardens',15),('Broken Wing',12),('Resonance Spire',18)],
 [('Tide Pumps',13),('Reef Nursery',15),('Sunken Hold',14),('Storm Shelter',17)],
 [('Backhaul',18),('Freight Circuit',14),('Signal Yard',11),('Grid Zero',13)],
 [('Landing Scar',12),('Dust Extractor',10),('Helium Farm',16),('Darkside Dish',11)],
 [('Spore Lab',15),('Acid Spill',16),('Fossil Bog',19),('Hazmat Gate',17)],
 [('Ghost Signal',18),('Lost Patrol',12),('Titan Grave',19),('Event Horizon',13)]]
OVERRIDES={
    # Geode Gardens: preserve a long firing sightline.
    18: [(0, 2), (1, 2), (1, 3), (2, 3), (2, 4), (3, 4), (3, 3), (4, 3), (4, 4), (5, 4), (5, 3), (5, 2), (6, 2), (6, 3), (7, 3), (7, 2), (7, 1), (8, 1), (8, 2), (8, 3), (8, 4), (9, 4), (9, 3), (9, 2)],
    # Sunken Hold: split coverage across both flanks.
    23: [(0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (3, 3), (3, 2), (4, 2), (4, 1), (4, 0), (5, 0), (5, 1), (5, 2), (6, 2), (6, 3), (6, 4), (7, 4), (7, 3), (8, 3), (8, 2), (7, 2), (7, 1), (8, 1), (8, 0), (9, 0), (9, 1), (9, 2)],
    # Dust Extractor: westbound mining switchback.
    30: [(0, 2), (0, 1), (0, 0), (1, 0), (2, 0), (3, 0), (3, 1), (4, 1), (4, 2), (5, 2), (5, 3), (4, 3), (3, 3), (3, 4), (4, 4), (5, 4), (6, 4), (7, 4), (8, 4), (8, 3), (7, 3), (7, 2), (8, 2), (8, 1), (9, 1), (9, 2)],
    # Lost Patrol: staggered bends and short patrol sightlines.
    38: [(0, 2), (0, 3), (1, 3), (1, 4), (2, 4), (3, 4), (3, 3), (3, 2), (4, 2), (4, 1), (3, 1), (3, 0), (4, 0), (5, 0), (5, 1), (6, 1), (6, 2), (6, 3), (5, 3), (5, 4), (6, 4), (7, 4), (7, 3), (8, 3), (9, 3), (9, 2)],
    # Hot Freight: long loading straight and a southern yard dogleg.
    2: [(0, 2), (0, 3), (1, 3), (1, 2), (2, 2), (3, 2), (3, 1), (4, 1), (4, 0), (5, 0), (6, 0), (6, 1), (6, 2), (6, 3), (6, 4), (7, 4), (7, 3), (7, 2), (7, 1), (7, 0), (8, 0), (9, 0), (9, 1), (9, 2)],
    # Cold Storage: alternating flanks leave firing sites on both sides.
    7: [(0, 2), (0, 1), (1, 1), (2, 1), (2, 0), (3, 0), (4, 0), (5, 0), (6, 0), (7, 0), (8, 0), (8, 1), (8, 2), (7, 2), (6, 2), (6, 3), (5, 3), (4, 3), (3, 3), (3, 4), (4, 4), (5, 4), (6, 4), (7, 4), (7, 3), (8, 3), (9, 3), (9, 2)],
    # Bone Grove: westbound switchback before rejoining the exit line.
    10: [(0, 2), (0, 3), (1, 3), (1, 4), (2, 4), (3, 4), (3, 3), (3, 2), (2, 2), (2, 1), (1, 1), (0, 1), (0, 0), (1, 0), (2, 0), (3, 0), (4, 0), (5, 0), (6, 0), (7, 0), (7, 1), (8, 1), (8, 2), (9, 2)],
    # Dust Convoy: staggered bends break up the long eastern traverse.
    15: [(0, 2), (0, 3), (1, 3), (1, 2), (1, 1), (2, 1), (3, 1), (3, 0), (4, 0), (4, 1), (5, 1), (5, 2), (4, 2), (3, 2), (2, 2), (2, 3), (2, 4), (3, 4), (3, 3), (4, 3), (4, 4), (5, 4), (6, 4), (6, 3), (7, 3), (8, 3), (9, 3), (9, 2)],
}
def walk(rng,n):
    # A simple path cannot cross itself or reuse a lane.
    start=(0,2)
    def extend(path):
        x,y=path[-1]
        remaining=n-len(path)
        if (x,y)==(9,2):return path if remaining==0 else None
        if 9-x+abs(2-y)>remaining:return
        options=[(x+1,y),(x-1,y),(x,y-1),(x,y+1)]
        rng.shuffle(options)
        for a,b in options:
            if 0<=a<10 and 0<=b<5 and (a,b) not in path:
                result=extend(path+[(a,b)])
                if result:return result
    return extend([start])
def round_path(points):
    out=[points[0]]
    for a,b,c in zip(points,points[1:],points[2:]):
        for j in range(9):
            t=j/8
            out.append(tuple(y+.40*((x-y)*(1-t)**2+(z-y)*t*t) for x,y,z in zip(a,b,c)))
    return out+[points[-1]]
def compile_map(i):
    rng=random.Random(10387+i)
    name,prop=THEMES[i//4][i%4]
    for attempt in range(200):
        cells=OVERRIDES.get(i+1) or walk(rng,22+2*(i%4)+2*(i//4%2))
        assert cells[0]==(0,2) and cells[-1]==(9,2) and len(set(cells))==len(cells)
        assert all(math.dist(a,b)==1 for a,b in zip(cells,cells[1:]))
        points=[(0,255)]+[(55+x*110,55+y*100) for x,y in cells]+[(1100,255)]
        rounded=round_path(points)
        length=round(sum(math.dist(a,b) for a,b in zip(rounded,rounded[1:])))
        if length<2050:continue
        candidates=[(55+x*110,55+y*100) for x in range(10) for y in range(5) if (x,y) not in cells]
        rng.shuffle(candidates)
        def gap(p,path):return min(math.dist(p,q) for q in path)
        sites=[p for p in candidates if 82<gap(p,rounded)<180]
        if len(sites)<12 or max(gap(q,sites) for q in rounded[::4])>249:continue
        # Anchor the hero prop in the largest interior clearing. Smaller clusters vary per seed.
        centre=max(candidates,key=lambda p:min(gap(p,rounded)-40,p[0],1100-p[0],p[1],510-p[1]))
        if gap(centre,rounded)<130:continue
        decor=[(*centre,prop,158)]
        for x,y in candidates:
            x+=rng.randint(-10,10);y+=rng.randint(-8,8)
            if gap((x,y),decor_positions(decor))<114 or rng.random()<.26:continue
            size=min(rng.randint(73,123),int((gap((x,y),rounded)-41)*1.66))
            kind=(10+(prop+i+3)%10) if len(decor)==1 else i//4
            decor.append((x,y,kind,size))
            if kind==i//4 and rng.random()<.63:
                for _ in range(2):
                    u,v=x+rng.choice([-1,1])*rng.randint(25,48),y+rng.randint(17,37)
                    if gap((u,v),rounded)>68:decor.append((u,v,kind,rng.randint(24,47)))
        return [points,sites,name,length,decor]
    raise ValueError(name)
def decor_positions(decor):return [x[:2] for x in decor]
maps=[compile_map(i) for i in range(40)]
assert len(set(str(m[0]) for m in maps))==40
print('Route lengths',min(m[3] for m in maps),max(m[3] for m in maps),sum(m[3] for m in maps)/40)
pathlib.Path('index.html').write_text(pathlib.Path('game.html').read_text().replace('/*MAPS*/null',json.dumps(maps,separators=(',',':'))).replace('/*ART*/',pathlib.Path('atlas.b64').read_text().strip()))
