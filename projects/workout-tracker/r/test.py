from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
  b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
  c=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,is_mobile=True,has_touch=True)
  pg=c.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
  pg.goto("http://localhost:8765/");pg.wait_for_timeout(500)
  wk=pg.evaluate("week");pw=pg.evaluate("prevWeek(week)")
  seed={pw:{"tue":{"ex":{str(i):{"done":True,"sets":3,"reps":10,"w":40+i*5} for i in range(7)},"warm":{}}}}
  pg.evaluate(f"localStorage.setItem('wt.v1',JSON.stringify({json.dumps(seed)}));db=JSON.parse(localStorage.getItem('wt.v1'))")
  for d in ["mon","tue","wed","thu","fri"]:
    pg.evaluate(f"day='{d}';view='log';render()")
    if d=="tue":
      pg.locator(".card .tog").first.click()
      for _ in range(10): pg.locator(".st button").nth(5).click()  # weight +
      pg.locator("details.warm summary").click()
    pg.wait_for_timeout(300);pg.screenshot(path=f"/workspace/workout-tracker/shot-{d}.png",full_page=True)
  saved=json.loads(pg.evaluate("localStorage.getItem('wt.v1')"))[wk]["tue"]["ex"]["0"];print("saved",saved)
  pg.reload();pg.evaluate("day='tue';view='cmp';render()");pg.wait_for_timeout(300)
  print("cmp",pg.inner_text(".tot"));pg.screenshot(path="/workspace/workout-tracker/shot-compare.png",full_page=True)
  print("errors",errs);b.close()
