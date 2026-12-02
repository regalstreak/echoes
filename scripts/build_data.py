import json
T={}
for l in open('scripts/tracks.jsonl'):
    d=json.loads(l); T[d['id']]=d
# name -> (spotifyId, note, confidence)
A={
"Sulk Station":("3YdTxkM85UzGEs3gkziBE3","Bengaluru trip-hop / electronic duo"),
"Hashbass":("0SFvkCtMeB2DSxgIPX6lzO","Delhi bassist-producer, hip-hop / bass"),
"When Chai Met Toast":("04hYGGSjYtLekuuJXEGrIl","Kochi indie folk-pop band"),
"Thievery Corporation":("25KNo5GDS6ZpLkjasaecA3","US downtempo / dub / lounge legends"),
"AkashaLive":("1JmEFUMD5BqmYKGoeRmkfr","Hungarian live handpan organic house"),
"Ulloo":(None,"Saba Azad & Imaad Shah's new alt-electronic duo"),
"HENGE":("5R09pajxQjiwdUH6Fw4yM5","UK cosmic 'space rock' rave band"),
"Parra for Cuva":("238y1dKPtMeFEpX3Y6H1Vr","German melodic / deep house (live)"),
"Priyansha":(None,"Bengaluru DJ / selector"),
"Kamari":(None,"Indian electronic DJ"),
"FILM":("2yj3A6f3QJAsRjVhWi1gKt","Delhi electronic producer (Sanil Sudan)"),
"Rafiki":("3ROQdOAplnJWKboYPuAbik","Mumbai house / bass DJ, Krunk founder"),
"Sweely":("1SYJDHr7kjUL4LlfK1jJ9m","French lo-fi / minimal house"),
"Hearthug":("6xOK9OmrXWAJhzdO9pRNGN","Tunisian acid house / breaks"),
"Amith Nadig":("24N8XeYYte0tWNhv3UTkwF","Bengaluru Carnatic flautist — 'Amitharanga' fusion set"),
"Two Eyed Wizard":("3QGNCybOCnUBbnJwbZlcWL","Bengaluru didgeridoo + electronic fusion"),
"Notep":("1ka1gR7aUmYayVLNPr3PYs","Thai experimental electronic / IDM"),
"Alboe":("37c4lUIdM8JcXBoDYEDrmc","Delhi electronica producer"),
"Monophonik":("4JTASwi0R6OcS7cr1EjNf2","Delhi breaks / acid / techno"),
"Lubiana":("7ojiPW0PaP28Dfl8CqfQ3Q","Belgian-Cameroonian kora singer-songwriter"),
"Curtain Blue":("6r8STBLeZpOSMiYySins15","Delhi downtempo / bass"),
"Cosmo's Midnight":("4VivsO1n4n2Mi2Btyb5gfL","Sydney electronic / nu-disco duo"),
"Meute":("1z5xbcOeFRQXBVDpvRPh8H","Hamburg techno marching band"),
"Tamil Jazz Collective":(None,"Chennai Carnatic-jazz ensemble"),
"Yussef Dayes":("2rspptKP0lPBdlJJAJHqht","UK jazz drummer / producer"),
"Weval":("12tZvy2xFpWSkuJ3FsfisZ","Dutch electronic duo (Ninja Tune)"),
"Santana":(None,"Bengaluru DJ (Santana Lambert) — not Carlos!"),
"Answer":("4wHltWlMIUBl7Ewjk7Mn9Q","⚠ Spotify match unverified"),
"Fish56Octagon":("46Ro78dkP2X0XUKmiovwL3","UK house / trance DJ"),
"Anyasa":("63zQTMtwPjkb5cFFMkL4xd","Anish Sood's melodic house alias (Anjunadeep)"),
"Arjun Vagale":("5VL3jFaGca1I18S1a9N6cs","Indian techno pioneer"),
"Joris Voorn":("4jGpKAmwvU263l0tUh4xKU","Dutch house / melodic techno icon"),
"Sakré":("7pHq9t9Oq4J48lBo5VL5xl","Indian electronic producer"),
"GNDHI":("3JCQBfcQu5347GddKkbKlo","Indian electronic producer"),
"SYEYL":("0VrWyZeTXQTSfcNCrtiKfS","Indian melodic electronic"),
"Calm Chor":("6LYRF2JXPberMzPY8Lzodo","Indian techno"),
"Life Enjoyers Club":("2sQ1bxPqzd7yAGfxAUZuGL","Indian electronic collective"),
"Elvis Lobo":("6YOldSnltjSfJE67R0CTkQ","Bengaluru guitarist / producer"),
"Ranjit Arapurakal":(None,"Musician / sound healer"),
}
def art(n):
    sid,note=A[n]; o={"name":n,"id":sid,"note":note}
    if sid and T[sid].get('tracks'):
        t=T[sid]['tracks'][0]; o["track"]={"title":t[0],"id":t[1],"by":t[2]}
    return o
# (day, stage, start "H:MM" pm, title, [artists])
S=[
(5,"Red Riddler","3:00","Sulk Station",["Sulk Station"]),
(5,"Red Riddler","4:30","Hashbass",["Hashbass"]),
(5,"Red Riddler","6:00","When Chai Met Toast",["When Chai Met Toast"]),
(5,"Red Riddler","7:45","Thievery Corporation",["Thievery Corporation"]),
(5,"Corona Striker","3:45","AkashaLive",["AkashaLive"]),
(5,"Corona Striker","5:15","Ulloo",["Ulloo"]),
(5,"Corona Striker","6:45","Henge",["HENGE"]),
(5,"Corona Striker","8:45","Parra for Cuva",["Parra for Cuva"]),
(5,"Dragon","2:00","Priyansha",["Priyansha"]),
(5,"Dragon","3:15","Kamari",["Kamari"]),
(5,"Dragon","4:30","FILM",["FILM"]),
(5,"Dragon","6:00","Rafiki",["Rafiki"]),
(5,"Dragon","7:30","Sweely",["Sweely"]),
(5,"Dragon","8:30","Hearthug",["Hearthug"]),
(5,"Big Trees","2:00","Amit Nadig presents Amitharanga",["Amith Nadig"]),
(5,"Big Trees","3:30","Two Eyed Wizard",["Two Eyed Wizard"]),
(5,"Big Trees","5:15","Notep",["Notep"]),
(5,"Big Trees","7:00","Alboe",["Alboe"]),
(5,"Big Trees","8:30","Monophonik",["Monophonik"]),
(6,"Red Riddler","4:00","Lubiana",["Lubiana"]),
(6,"Red Riddler","5:30","Curtain Blue",["Curtain Blue"]),
(6,"Red Riddler","7:15","Cosmo's Midnight",["Cosmo's Midnight"]),
(6,"Red Riddler","8:45","Meute",["Meute"]),
(6,"Corona Striker","3:00","Tamil Jazz Collective",["Tamil Jazz Collective"]),
(6,"Corona Striker","4:45","Notep",["Notep"]),
(6,"Corona Striker","6:15","Yussef Dayes",["Yussef Dayes"]),
(6,"Corona Striker","8:00","Weval",["Weval"]),
(6,"Dragon","2:00","Santana",["Santana"]),
(6,"Dragon","3:15","Answer",["Answer"]),
(6,"Dragon","4:45","Fish56Octagon",["Fish56Octagon"]),
(6,"Dragon","6:30","Anyasa B2B Arjun Vagale — Housewerk",["Anyasa","Arjun Vagale"]),
(6,"Dragon","8:30","Joris Voorn",["Joris Voorn"]),
(6,"Big Trees","3:00","Sakré",["Sakré"]),
(6,"Big Trees","4:30","GNDHI",["GNDHI"]),
(6,"Big Trees","6:00","SYEYL",["SYEYL"]),
(6,"Big Trees","7:30","AkashaLive",["AkashaLive"]),
(6,"Big Trees","8:45","Sound Therapy",["Calm Chor","Life Enjoyers Club","Elvis Lobo","Ranjit Arapurakal"]),
]
def mins(s):
    h,m=map(int,s.split(':')); return (h+12)*60+m
acts=[]
for d,st,t,title,ars in S:
    start=mins(t)
    nxt=[mins(x[2]) for x in S if x[0]==d and x[1]==st and mins(x[2])>start]
    end=min(nxt) if nxt else 22*60
    slug=f"d{d}-{title.lower()}".replace(' ','-')
    slug=''.join(c for c in slug if c.isalnum() or c=='-')
    short={"Amit Nadig presents Amitharanga":"Amitharanga","Anyasa B2B Arjun Vagale — Housewerk":"Anyasa b2b Arjun Vagale"}.get(title)
    acts.append({"short":short,"key":slug,"day":d,"stage":st,"start":start,"end":end,"title":title,"artists":[art(a) for a in ars]})
open('data.js','w').write("window.ACTS = "+json.dumps(acts,ensure_ascii=False,indent=1)+";\n")
print(len(acts))
