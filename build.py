"""Developer map compiler. Run python3 build.py after editing ROUTES or adding overrides."""
import json,random,math,pathlib
# Alternating high and low waypoints. Horizontal positions vary by blueprint.
ROUTES=[[1,4,7,9],[2,4,6,9],[1,3,6,8],[2,5,8]]
OVERRIDES={} # mission number (1-based) -> list of [x,y] pixel pairs
def compile_map(i):
    rng=random.Random(233+i)
    xs=ROUTES[i%4]
    flip=i//4%2
    points=[[0,255]]
    for j,x in enumerate(xs):
        y=rng.choice([72,96,120,145])
        if (j+flip)%2:y=510-y
        points.append([x*100+rng.randrange(-22,23),y])
    points.append([1100,255])
    points=OVERRIDES.get(i+1,points)
    assert points[0]==[0,255] and points[-1]==[1100,255]
    road=[]
    for (x,y),(u,v) in zip(points,points[1:]):
        assert x<u and 45<=v<=465
        n=math.ceil(math.hypot(u-x,v-y)/6)
        road.extend((x+(u-x)*j/n,y+(v-y)*j/n) for j in range(n))
    def gap(p,path):return min(math.dist(p,q) for q in path)
    candidates=[(x,y) for x in range(75,1030,25) for y in range(85,470,25)]
    pads=[]
    for p in sorted(candidates,key=lambda p:abs(gap(p,road)-95)+rng.random()*32):
        if 82<=gap(p,road)<=150 and (not pads or gap(p,pads)>=143) and math.dist(p,(1050,255))>118:
            pads.append(p)
    assert len(pads)>=10 and max(gap(q,pads) for q in road[10:-12])<245
    return [points,sorted(pads)]
maps=[compile_map(i) for i in range(40)]
assert len(set(str(m[0]) for m in maps))==40
pathlib.Path('index.html').write_text(pathlib.Path('game.html').read_text().replace('/*MAPS*/null',json.dumps(maps,separators=(',',':'))))
