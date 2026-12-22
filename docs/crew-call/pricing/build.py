"""Build a standalone review file in a private preview's public folder only."""
from pathlib import Path
import sys
def read(f): return Path(f).read_text()
post='/signup/employer?redirect=%2Fdashboard%2Fjobs%2Fnew'
action=f'<div class="actions"><a class="cta" href="{post}">Post a job for free <span aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></span></a><a href="/login">Log in</a></div>'
helmet='<img class="hat" src="/crew/helmet.svg" alt="">'
title='<div class="eyebrow">Employers &nbsp; / &nbsp; Pricing</div>'
board=f'''<section class="amber board"><div class="wrap split">
<div>{title}<h1>Post a nuclear<br>job for free.</h1>
<p class="intro">List your US opening for <b>60 days</b> on the job board and matching state and role pages.</p>{action}
<a class="pitch" href="#featured"><span>★ &nbsp; Get featured</span><span>$99 once · 30 days ↓</span></a></div>
<div class="sample">{helmet}<div class="paper">
<div class="tag">Sample job board</div>
<div class="choices"><button aria-pressed="false">Standard · $0</button><button aria-pressed="true">Featured · $99</button></div>
<div class="jobs" aria-live="polite">
<div class="job yours"><span class="mark">Y</span><div><b>Site Reactor Engineer</b><small>Your company · Byron, IL</small></div><strong>★ Featured</strong></div>
<div class="job"><span class="mark">R</span><div><b>Radiation Protection Technician</b><small>Richland, WA</small></div></div>
<div class="job"><span class="mark">E</span><div><b>Electrical Designer</b><small>Charlotte, NC</small></div></div>
</div><div class="channels"><span>Homepage spotlight</span><span>Monday digest</span></div></div><div class="note" role="status">Featured · Pinned, plus homepage and email placement.</div></div></div></section>'''
facts=['On the job board and matching state and role pages','Applications via your careers page or by email with a CV','Manage the listing from your employer dashboard','Pinned to the top of the board with a Featured badge','Shown in Featured jobs on the homepage','Included in every Monday digest during promotion']
def listof(items):return '<ul>'+''.join('<li>'+i+'</li>' for i in items)+'</ul>'
compare='''<section class="wrap compare"><h2>What you get</h2><div class="cols">'''+''.join(f'<article><h3>{name}<span>{price}</span></h3>{listof(items)}</article>' for name,price,items in [('Standard listing','$0 · 60 days',facts[:3]),('Add Featured','+$99 · 30 days',facts[3:])])+'</div></section>'
rates=f'''<section class="wrap rates"><div class="heading"><div>{title}<h1>Nuclear job pricing</h1></div>{helmet}</div>
<p class="intro">Every US listing starts free. Add Featured when you post or later from your dashboard.</p>{action}
<div class="tariff"><div><h2>Standard listing</h2><span>60 days</span></div><b>$0</b>{listof(facts[:3])}</div>
<div class="tariff extra"><div><h2>+ Featured</h2><span>30 days · Optional</span></div><b>$99 <small>once</small></b>{listof(facts[3:])}</div>
<p>Featured is a separate one-time payment. No subscription.</p></section>'''
calendar=f'''<section class="dark"><div class="wrap split"><div>{title}<h1>60 days on<br>the board.</h1>
<p class="intro">Post a US nuclear job for <b>$0</b>. For <b>$99 once</b>, get 30 days at the top of the board, on the homepage and in the Monday digest.</p>{action}</div>
<div class="plan"><h2>Plan your listing</h2><p>Example only · Day 1 is the day you post.</p>
<div class="track"><b>Free listing</b><span>Days 1–60</span></div>
<div class="scale"><i></i></div>
<div class="track"><b>Featured</b><output>Days 1–30</output></div>
<div class="scale promo"><i></i></div>
<label for="start">Try a Featured start day</label>
<input type="range" min="1" value="1" max="31" id="start">
<small>Illustration only. Promotion starts when the upgrade goes live.</small></div></div></section>'''
faq='''<section class="wrap faq"><h2>Before you post</h2><div>
<details><summary>When do I pay?</summary><p>Posting is free. You can add Featured when you post or later from your dashboard. You pay $99 once at a separate Stripe checkout. The 30 days start when the job is marked Featured. There’s no subscription.</p></details>
<details><summary>What if I fill the job early?</summary><p>Once the job is featured, the fee is nonrefundable even if you close the listing early. If you pay and it never goes live as Featured, you get a full refund.</p></details>
<details><summary>Can I get an invoice or post multiple roles?</summary><p>Email <a href="mailto:nuclearhustle@gmail.com">nuclearhustle@gmail.com</a> for help with multiple openings or an invoice before payment.</p></details>
<p><a href="/terms">Terms and conditions</a> &nbsp; · &nbsp; <a href="/contact">Contact us</a></p></div></section>'''
benefits="""<section id="featured" class="upgrade"><div class="wrap">
<div class="offer"><div><div class="eyebrow">Optional upgrade</div><h2>★ Featured listing</h2></div>
<div class="price"><b>$99</b><span>One payment<br>30 days of promotion</span></div></div>
<div class="perks">
<div><svg viewBox="0 0 24 24"><path d="M4 3h16v6H4zM4 14h16M4 19h12"/></svg><h3>Top of the job board</h3><p>Your job stays in the pinned group with a Featured badge as new roles arrive.</p></div>
<div><svg viewBox="0 0 24 24"><path d="M3 4h18v16H3zM3 9h18M7 13h5M7 16h9"/></svg><h3>Homepage spotlight</h3><p>Your opening appears in Featured jobs, above the latest listings.</p></div>
<div><svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zM2 6l10 8L22 6"/></svg><h3>Every Monday digest</h3><p>Reach subscribers by email each Monday while your job is featured.</p></div>
</div>
<p class="how">Choose Featured when you post or upgrade later from your dashboard. You pay separately at checkout.</p>
</div></section>
<section class="wrap base"><div><h2>Standard listing</h2><b>Free for 60 days</b></div>
<div><h3>Included with every post</h3>"""+listof(facts[:3])+"""</div></section>"""
parts=[board+benefits,rates,calendar+compare]
variants='const variants=['+','.join('()=>document.querySelector("#view'+str(i)+'").innerHTML' for i in range(3))+'];'
doc=f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Job posting prices · Nuclear Hustle · Private study</title>
<style>{read('styles.css')}{read('picker.css')}</style>
<header class="wrap"><a href="/"><img src="/crew/wordmark.svg" alt="Nuclear Hustle"></a><a href="/jobs">Browse jobs</a><a href="/pricing">Original pricing</a><a href="/login">Log in</a><a class="post" href="{post}">Post a job</a></header>
<main><div id="stage">{parts[0]}</div>{faq}</main>
<footer><div class="wrap">Private design study · Sample placements only &nbsp; / &nbsp; <a href="/pricing">Compare original</a></div></footer>
{''.join(f'<template id="view{i}">{part}</template>' for i,part in enumerate(parts))}
<div hidden id="controls">{read('picker.html')}</div>
<script>{variants}
{read('interact.js')}
{read('picker.js')}</script></html><!--{read("picker-LICENSE.txt")}-->'''
Path(sys.argv[1]).write_text(doc)
