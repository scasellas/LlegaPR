#!/usr/bin/env python3
"""Money per buyer in the $27 review card funnel, and whether it pays for its own ads.

Run:   python3 scripts/economia_tarjeta.py
After real sales, put in what actually happened, for example:
       python3 scripts/economia_tarjeta.py --cpa 18 --stand 0.22 --door 0.09 --fix 0.05 --refund 0.04

The numbers in docs/economia-tarjeta-27.md come from the defaults here. Take rates, refunds and the
cost per sale are guesses until real orders come in.
"""
import argparse

IVU = 0.115                 # on products; shipping is not taxed (same as scripts/economia.py)
FEE_P, FEE_F = 0.029, 0.30  # Stripe, on everything charged, IVU included
SHIP = 8.95                 # paid by the buyer, paid to Tap Tag: nets to $0
CARD = 13.97                # Tap Tag review card, partner price (70% of $19.95). Confirm: scripts/taptag.js catalogo
STAND = 20.97               # Tap Tag small standup sign, partner price
SIGN = 20.97                # Tap Tag window review sticker (door sign), partner price

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument('--card', type=float, default=26.95, help='card price before shipping and IVU (default 26.95: $39.00 all-in)')
p.add_argument('--stand-price', type=float, default=29, help='bump: counter stand price (default 29)')
p.add_argument('--door-price', type=float, default=29, help='bump: door sign price (default 29)')
p.add_argument('--fix-price', type=float, default=79, help='one-click offer: Profile fix price (default 79)')
p.add_argument('--stand', type=float, default=0.30, help='share of buyers who add the stand (default 0.30)')
p.add_argument('--door', type=float, default=0.15, help='share who add the door sign (default 0.15)')
p.add_argument('--fix', type=float, default=0.07, help='share who buy the Profile fix (default 0.07)')
p.add_argument('--refund', type=float, default=0.07, help='share who use the 14-day guarantee (default 0.07)')
p.add_argument('--cpa', type=float, default=None, help='real ad cost per sale, to check the stop line')
a = p.parse_args()


def fee(products, ship=0.0, fixed=True, ivu=IVU):
    return FEE_P * (products * (1 + ivu) + ship) + (FEE_F if fixed else 0)


rows = []
# Checkout: card + shipping, one charge. Both bumps ride on the same charge and the same box.
f = fee(a.card, SHIP)
rows.append(('Card (front)', 1.0, a.card, CARD, f))
rows.append(('Bump: counter stand', a.stand, a.stand_price, STAND, fee(a.stand_price, fixed=False)))
rows.append(('Bump: door sign', a.door, a.door_price, SIGN, fee(a.door_price, fixed=False)))
# After paying: one-click Profile fix (ReviewsPR x Estable Studio), its own charge. No product cost;
# it costs the owner 60-90 minutes, which is not counted in dollars here. IVU on services assumed 11.5%.
rows.append(('One-click: Profile fix', a.fix, a.fix_price, 0.0, fee(a.fix_price)))

print(f'== Per buyer, before ads (card ${a.card:.0f} + ${SHIP} shipping + IVU)')
contrib = 0.0
for name, take, price, cost, fe in rows:
    margin = price - cost - fe
    contrib += take * margin
    print(f'  {name:24s} takes {take*100:5.1f}%  price ${price:6.2f}  cost ${cost:6.2f}  Stripe ${fe:5.2f}'
          f'  margin ${margin:6.2f}  per buyer ${take*margin:6.2f}')

# The guarantee refunds the products (card and bumps), not shipping or IVU. The buyer keeps them,
# so Tap Tag's cost and Stripe's fee are lost. The Profile fix has its own refund rule.
products = a.card + a.stand * a.stand_price + a.door * a.door_price
refunds = a.refund * products
net = contrib - refunds
print(f'  Refunds: {a.refund*100:.0f}% of ${products:.2f} average products'
      f'{"":>37s}-${refunds:.2f}')
print(f'  NET PER BUYER, before ads: ${net:.2f}')
print(f'  Buyer pays for the card alone: ${a.card+round(a.card*IVU+1e-9,2)+SHIP:.2f} (IVU rounded to the cent)')

print(f'\n== Self-liquidating? Break-even ad cost per sale: ${net:.2f}')
for cpa in [8, 10, 12, 15, 17, 20, 22, 25]:
    left = net - cpa
    print(f'  ads ${cpa:>2} a sale: {"keeps" if left >= 0 else "loses"} ${abs(left):5.2f} a buyer;'
          f' 30 buyers {"+" if left >= 0 else "-"}${abs(30*left):7.2f}')

wo = net - a.fix * (a.fix_price - fee(a.fix_price))
print(f'\n== Without the Profile fix: ${wo:.2f} a buyer. The fix is worth ${net-wo:.2f} a buyer at {a.fix*100:.0f}%.')

if a.cpa is not None:
    left = net - a.cpa
    print(f'\n== Stop line check: ads cost ${a.cpa:.2f} a sale, buyers leave ${net:.2f}.')
    if left >= 0:
        print(f'  Self-liquidating: ${left:.2f} left per buyer. Keep going.')
    else:
        print(f'  Not self-liquidating: ${-left:.2f} short per buyer. Stop and fix the ads, the offers or the price.')
