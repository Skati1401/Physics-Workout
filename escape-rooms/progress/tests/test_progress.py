import re,json,sys,time,urllib.request
from playwright.sync_api import sync_playwright
import os
KEY=os.environ['TEACHER_KEY']   # printed by gas_stub.js
BASE='http://localhost:8123/escape-rooms/'
fails=[];posts=[];errs=[]
def chk(c,m):
    print(('PASS ' if c else 'FAIL ')+m)
    if not c: fails.append(m)
with sync_playwright() as p:
    b=p.chromium.launch()
    def newpage(ctx,url):
        pg=ctx.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('request',lambda r: posts.append(json.loads(r.post_data)) if r.method=='POST' and '8787' in r.url else None)
        pg.goto(url); return pg
    tctx=b.new_context(viewport={'width':1366,'height':800})
    t=newpage(tctx,BASE+'teacher.html')
    t.fill('#k','WRONG'); t.click('#kf button'); t.wait_for_selector('.msg.bad')
    chk('not right' in t.inner_text('.msg'),'wrong teacher key refused')
    t.fill('#k',KEY); t.click('#kf button'); t.wait_for_selector('#nf')
    t.fill('#nl','11A2 test'); t.click('#nf button'); t.wait_for_selector('#lnk')
    link=t.inner_text('#lnk'); print(link)
    code=link.split('lesson=')[1]
    chk(re.match(r'^[A-Z2-9]{5}$',code) is not None,'lesson code made: '+code)
    chk('/escape-rooms/reactor-meltdown/?lesson=' in link,'student link points at the room')
    chk('No groups yet' in t.inner_text('#live'),'empty state')

    sctx=b.new_context(viewport={'width':1366,'height':800})
    a=newpage(sctx,link)
    a.fill('input[name=team]','Alpha <b>x</b>'); a.fill('input[name=name]','Secret Student')
    a.check('input[name=size][value="4"]'); a.check('input[name=player][value="1"]'); a.click('button[type=submit]')
    a.wait_for_selector('.lock')
    chk(a.locator('.lesson-tag').count()==1,'lesson tag shows')
    a.fill('input.answer','1'); a.click('[data-unlock]'); a.wait_for_selector('.lock-msg.bad')
    a.fill('input.answer','700'); a.click('[data-unlock]'); a.wait_for_selector('[data-next]')
    a.click('[data-next]'); a.wait_for_selector('.lock')
    # teacher unlock Q2
    a.click('[data-teacher-toggle], .teacher-link, summary:has-text("Teacher")') if a.locator('[data-teacher-toggle], .teacher-link, summary:has-text("Teacher")').count() else None
    time.sleep(1)
    evs=[x['ev'] for x in posts]; print(evs)
    chk(evs[:4]==['start','wrong','ok','next'],'events start, wrong, ok, next')
    chk(all('name' not in x and 'Secret' not in json.dumps(x) for x in posts),'no student name or answer sent')
    last=posts[-1]; chk(last['team']=='Alpha <b>x</b>' and last['player']==1 and last['system']=='CO₂' and last['done']==[1] and last['tries']=={'1':1} and last['at']==1,'snapshot fields right')
    # second group, idle
    c2=b.new_context(viewport={'width':390,'height':800}); bb=newpage(c2,link)
    bb.fill('input[name=team]','Beta'); bb.fill('input[name=name]','Other'); bb.check('input[name=size][value="3"]'); bb.check('input[name=player][value="2"]'); bb.click('button[type=submit]'); bb.wait_for_selector('.lock')
    time.sleep(1)
    t.wait_for_timeout(11000)
    txt=t.inner_text('#live'); print(txt.replace('\n',' | '))
    chk('Alpha <b>x</b>' in txt and t.locator('#live b:has-text("x")').count()==0,'team name escaped')
    chk('Beta' in txt and '2 groups' in txt.replace('\n',' ') or t.locator('.sum .stat b').first.inner_text()=='2','two groups listed')
    chk('1 wrong' in txt,'wrong tries shown')
    chk(t.locator('.pip.done').count()==1 and t.locator('.pip.now').count()==2,'pips: Q1 done, Q2 now (Alpha), Q1 now (Beta)')
    # age rows 10 min -> quiet
    urllib.request.urlopen('http://localhost:8787/__age?min=10').read()
    t.wait_for_timeout(10500)
    txt=t.inner_text('#live'); chk('Offline' in txt,'old rows show Offline')
    a.wait_for_timeout(31000)   # heartbeat refreshes Alpha: online but quiet since "moved" is old
    t.wait_for_timeout(10500)
    txt=t.inner_text('#live'); print(txt.replace('\n',' | '))
    chk('Quiet' in txt and t.locator('tr.help').count()>=1,'heartbeat keeps Alpha online; moved age makes it Quiet and flags it')
    chk(t.locator('tr.help').count()==2 and t.locator('tbody tr').first.get_attribute('class')=='help','quiet groups flagged and sorted to the top')
    t.screenshot(path='/tmp/teacher.png')
    # a room opened without lesson link reports nothing
    n0=len(posts); c3=b.new_context(); d=newpage(c3,BASE+'reactor-meltdown/'); d.fill('input[name=team]','Solo'); d.fill('input[name=name]','S'); d.check('input[name=player][value="1"]'); d.click('button[type=submit]'); d.wait_for_selector('.lock'); time.sleep(1)
    chk(len(posts)==n0 and d.locator('.lesson-tag').count()==0,'no lesson link: nothing sent, no tag')
    # closed lesson ignored by server; room still works
    r=urllib.request.urlopen(f'http://localhost:8787/?key={KEY}&action=end&lesson={code}&callback=f').read(); 
    a.fill('input.answer','1'); a.click('[data-unlock]'); time.sleep(1)
    dump=json.loads(urllib.request.urlopen('http://localhost:8787/__dump').read()); n=dump['log']
    a.fill('input.answer','2'); a.click('[data-unlock]'); time.sleep(1)
    dump2=json.loads(urllib.request.urlopen('http://localhost:8787/__dump').read())
    chk(dump2['log']==n,'ended lesson takes no more reports')
    chk(a.locator('.lock-msg.bad').count()>=1,'room works while lesson ended')
    # script unreachable: room still plays
    ctx4=b.new_context(); 
    e=ctx4.new_page(); e.on('pageerror',lambda x:errs.append(str(x)))
    e.route('**/localhost:8787/**',lambda r:r.abort())
    e.goto(link); e.fill('input[name=team]','Dead'); e.fill('input[name=name]','D'); e.check('input[name=player][value="1"]'); e.click('button[type=submit]'); e.wait_for_selector('.lock')
    e.fill('input.answer','700'); e.click('[data-unlock]'); e.wait_for_selector('[data-next]')
    chk(True,'room plays with the script blocked')
    chk(not errs,'no page errors '+str(errs))
    b.close()
print('FAILS',fails); sys.exit(1 if fails else 0)
