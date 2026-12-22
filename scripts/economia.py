#!/usr/bin/env python3
# Run: python3 scripts/economia.py  (numbers in docs/economia-stand-37.md come from here)
# Unit economics of the $37 stand funnel. Costs from docs/embudo-taptag.md; take rates are assumptions.
IVU=0.115; FEE_P=0.029; FEE_F=0.30
STAND, STICKER, SHIP = 20.97, 11.87, 8.95
PERFIL=79      # Perfil Al Día · ReviewsPR × Estable Studio: a service, no Tap Tag cost; 60-90 min of the owner's time (not counted)
REFUND=0.07   # share of buyers who use the guarantee (assumption, same as earlier model)

def fee(amount_products, ship=0.0, fixed=True):
    return FEE_P*(amount_products*(1+IVU)+ship) + (FEE_F if fixed else 0)

def per_buyer(front=37, b2_price=29, b2_take=0.14, perfil_take=1/15, refund=REFUND, verbose=False):
    rows=[]
    # front order: stand + shipping, one charge
    f=fee(front, SHIP)
    rows.append(('Stand (front)',1.0,front,STAND,round(f,2),front-STAND-f))
    # the only bump: second stand, same charge, same box
    f2=fee(b2_price,fixed=False); m2=b2_price-STAND-f2
    rows.append((f'Bump: 2nd stand ${b2_price}',b2_take,b2_price,STAND,round(f2,2),m2))
    # the one-click offer after paying (2026-12-22): Perfil Al Día, new charge with IVU, done by Estable Studio
    fp=fee(PERFIL); mp=PERFIL-fp
    rows.append((f'OTO: Perfil Al Dia ${PERFIL}',perfil_take,PERFIL,0.0,round(fp,2),mp))
    contrib=sum(t*m for _,t,_,_,_,m in rows)
    products=sum(t*p for n,t,p,_,_,_ in rows if not n.startswith('OTO: Perfil'))
    refunds=refund*products   # products refunded; Tap Tag cost and Stripe fees are lost
    net=contrib-refunds
    if verbose:
        for r in rows: print(f'  {r[0]:28s} take {r[1]*100:5.1f}%  price ${r[2]:6.2f}  cost ${r[3]:6.2f}  fee ${r[4]:5.2f}  margin ${r[5]:6.2f}  per buyer ${r[1]*r[5]:6.2f}')
        print(f'  refunds {refund*100:.0f}% of product revenue ${products:.2f}: -${refunds:.2f}')
    return dict(products=products, contrib=contrib, refunds=refunds, net=net)

print('== Base case: stand $37, 2nd stand bump $29')
r=per_buyer(verbose=True); print(f'  NET per buyer before ads: ${r["net"]:.2f}  (avg products ${r["products"]:.2f})')
print('\n== Second-stand price options (take rate guesses rise as price falls)')
for p,t in [(37,0.08),(32,0.11),(29,0.14),(27,0.16),(25,0.18)]:
    m=p-STAND-fee(p,fixed=False)
    r=per_buyer(b2_price=p,b2_take=t)
    print(f'  ${p}: margin each ${m:5.2f}  take {t*100:.0f}% -> ${t*m:4.2f} per buyer; net per buyer ${r["net"]:.2f}')
print('\n== Perfil Al Dia take rate (guess; full refund only if Google gives no access)')
for t in [0.03,1/15,0.10]:
    r=per_buyer(perfil_take=t); print(f'  {t*100:4.1f}% take: net per buyer ${r["net"]:.2f}')
print('\n== Front price sensitivity (bump $29)')
for fp in [37,42,47]:
    r=per_buyer(front=fp); print(f'  front ${fp}: net per buyer ${r["net"]:.2f}')
print('\n== Ads: profit per buyer and per month at 30 / 60 / 100 buyers')
net=per_buyer()['net']
for cpa in [8,10,12,15,20,25]:
    out=[]
    for n in [30,60,100]:
        out.append(f'{n}/mo: ${n*(net-cpa):8.2f}')
    print(f'  CPA ${cpa:>2}: per buyer ${net-cpa:6.2f} | '+' | '.join(out))
print(f'  break-even CPA: ${net:.2f} (HighLevel costs us nothing)')
print('\n== Affiliates')
r=per_buyer(); prod=r['products']
for label,c in [('flat $8',8),('flat $10',10),('flat $12',12),('15% of products',0.15*prod),('20% of products',0.20*prod)]:
    # commission only on orders that pass 14 days (no refund) -> expected cost per buyer = (1-refund)*c
    cost=(1-REFUND)*c
    print(f'  {label:18s} = ${c:5.2f} per sale, expected ${cost:5.2f} -> we keep ${net-cost:5.2f} per affiliate buyer')
