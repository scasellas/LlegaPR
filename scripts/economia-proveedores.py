#!/usr/bin/env python3
# Run: python3 scripts/economia-proveedores.py  (numbers in docs/economia-proveedores.md come from here)
# Cost and profit per stand for each supplier in docs/alibaba-proveedores.md, at several customer prices.
# Stand only (one stand per order, no bump or door sign), so the suppliers compare cleanly.
IVU = 0.115                  # charged on top of the price (shipping included in the price)
FEE_P, FEE_F = 0.029, 0.30   # Stripe, on the total the buyer pays
REFUND = 0.07                # guarantee refunds (guess, same as scripts/economia.py): price back, costs lost

# --- Assumptions for imported stands: replace with the real DDP quotes -----------------------
FREIGHT = 1.00   # air freight China -> PR per stand (~10 kg for 100 stands at ~$10/kg)
DUTY = 0.50      # import duties as a share of the factory price (placeholder, deliberately high)
SETUP = 0.50     # artwork plate / variable-data setup, ~$50 spread over 100
MAIL = 6.00      # USPS Ground Advantage PR -> PR, estimate; check on Pirate Ship
MAILER = 0.50    # padded envelope or small box
LABOR = 0.00     # your time to pack and mail; set e.g. 2.00 if you pay someone

def imported(unit):  # landed cost delivered to the buyer's door
    return unit + FREIGHT + DUTY * unit + SETUP + MAIL + MAILER + LABOR

SUPPLIERS = [  # name, cost delivered to the buyer, first order (units, cash up front)
    ("Tap Tag, 1 per order (today)",      20.97 + 8.95,                 (1, 20.97 + 8.95)),
    ("Tap Tag, 10+ to PR, you mail",      14.98 + 2.00 + MAIL + MAILER, (10, 10 * 16.98)),
    ("Shenzhen Tianjun (variable QR)",    imported(4.28),               (100, 100 * (4.28 * (1 + DUTY) + FREIGHT + SETUP))),
    ("Guangzhou Boto (L-shape)",          imported(3.00),               (50, 50 * (3.00 * (1 + DUTY) + FREIGHT + 1.00))),
    ("Shenzhen Chuangxinjia (verified)",  imported(2.60),               (100, 100 * (2.60 * (1 + DUTY) + FREIGHT + SETUP))),
    ("Chengdu Mind IOT (verified)",       imported(2.40),               (100, 100 * (2.40 * (1 + DUTY) + FREIGHT + SETUP))),
    ("Quanzhou Xiaoju (Spanish, stock)",  imported(1.60),               (100, 100 * (1.60 * (1 + DUTY) + FREIGHT + SETUP))),
    ("Shenzhen Ecatoo",                   imported(0.71),               (100, 100 * (0.71 * (1 + DUTY) + FREIGHT + SETUP))),
    ("Shenzhen Kazhirun",                 imported(0.70),               (100, 100 * (0.70 * (1 + DUTY) + FREIGHT + SETUP))),
]

def profit(price, cost):
    """price: what you charge before IVU, shipping included."""
    total = price * (1 + IVU)
    fee = FEE_P * total + FEE_F
    return price - cost - fee - REFUND * price

def profit_today():  # $37 + $8.95 shipping charged apart, IVU on the stand only (scripts/economia.py)
    total = 37 * (1 + IVU) + 8.95
    fee = FEE_P * total + FEE_F
    return 37 - 20.97 - fee - REFUND * 37, total

PRICES = [19.95, 24.95, 29.95, 34.95]

if __name__ == "__main__":
    p0, t0 = profit_today()
    print(f"Today: $37 + $8.95 shipping, buyer pays ${t0:.2f}, you keep ${p0:.2f} before ads\n")
    print("Buyer pays (with IVU):           " + "".join(f"{p*(1+IVU):>10.2f}" for p in PRICES))
    print("Your price (shipping included):  " + "".join(f"{p:>10.2f}" for p in PRICES))
    print("-" * 74)
    print(f"{'Supplier':33}{'cost':>7}" + "".join(f"{'profit':>10}" for _ in PRICES))
    for name, cost, _ in SUPPLIERS:
        print(f"{name:33}{cost:>7.2f}" + "".join(f"{profit(p, cost):>10.2f}" for p in PRICES))
    print("\nFirst order, cash up front (before you sell any):")
    for name, _, (n, cash) in SUPPLIERS:
        print(f"  {name:33} {n:>4} units  ${cash:>8.2f}")
    print("\nIf freight + duties come in twice as high (FREIGHT 2.00, DUTY 1.00):")
    FREIGHT, DUTY = 2.00, 1.00
    for name, unit in [("Shenzhen Tianjun", 4.28), ("Shenzhen Chuangxinjia", 2.60), ("Shenzhen Ecatoo", 0.71)]:
        c = imported(unit)
        print(f"  {name:22} cost {c:5.2f}  profit at $24.95: {profit(24.95, c):5.2f}  at $29.95: {profit(29.95, c):5.2f}")
