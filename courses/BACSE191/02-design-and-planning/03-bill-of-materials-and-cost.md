---
title: "Bill of Materials and Cost-effectiveness"
summary: "Building a bill of materials, budgeting with contingency, payback and break-even, and judging cost-effectiveness honestly."
---

# Bill of Materials and Cost-effectiveness

The course outcomes ask you to **demonstrate cost-effectiveness**. "Our parts were cheap" is not a demonstration. You need a cost, a benefit and a comparison.

---

## 1. Bill of materials (BOM)

A **bill of materials** is the list of every part with quantity, unit price and amount.

$$\text{Total} = \sum_i q_i \times p_i, \qquad \text{Budget need} = \text{Total} \times (1 + c)$$

where $c$ is the **contingency** fraction, money kept for breakage, wrong parts and price changes.

### Worked example 1: the DripMate BOM

```python
# Bill of materials for one DripMate prototype. Prices are assumed
# example values in rupees, not quotations.
bom = [  # part, quantity, unit price, group
    ("ESP32 development board",        1,  450, "control"),
    ("Capacitive soil moisture probe", 3,  150, "sensing"),
    ("12 V direct-acting solenoid",    1,  450, "water"),
    ("MOSFET driver with diode",       1,   80, "control"),
    ("LiFePO4 pack 12.8 V 3 Ah",       1, 1400, "power"),
    ("Solar panel 5 W",                1,  450, "power"),
    ("LiFePO4 solar charger",          1,  500, "power"),
    ("Buck converter 12 V to 5 V",     1,   90, "power"),
    ("IP65 enclosure",                 1,  350, "mechanical"),
    ("Tube, 20 drippers, filter",      1,  600, "water"),
    ("Wire, connectors, board, fuse",  1,  300, "control"),
    ("3D print filament, brackets",    1,  200, "mechanical"),
]
total, groups = 0, {}
print(f"{'part':32}{'qty':>4}{'rate':>6}{'amount':>8}")
for part, q, rate, g in bom:
    total += q*rate
    groups[g] = groups.get(g, 0) + q*rate
    print(f"{part:32}{q:>4}{rate:>6}{q*rate:>8}")
cont = round(total * 0.10)
print(f"\nsubtotal {total}, 10% contingency {cont}, budget need {total+cont}")
print("limit 6000 ->", "within" if total + cont <= 6000 else "over")
print("\nshare of subtotal by group")
for g, v in sorted(groups.items(), key=lambda kv: -kv[1]):
    print(f"{g:12}{v:>6}{100*v/total:>7.1f}%")
```

Output:

```text
part                             qty  rate  amount
ESP32 development board            1   450     450
Capacitive soil moisture probe     3   150     450
12 V direct-acting solenoid        1   450     450
MOSFET driver with diode           1    80      80
LiFePO4 pack 12.8 V 3 Ah           1  1400    1400
Solar panel 5 W                    1   450     450
LiFePO4 solar charger              1   500     500
Buck converter 12 V to 5 V         1    90      90
IP65 enclosure                     1   350     350
Tube, 20 drippers, filter          1   600     600
Wire, connectors, board, fuse      1   300     300
3D print filament, brackets        1   200     200

subtotal 5320, 10% contingency 532, budget need 5852
limit 6000 -> within

share of subtotal by group
power         2440   45.9%
water         1050   19.7%
control        830   15.6%
mechanical     550   10.3%
sensing        450    8.5%
```

- R3 (at most ₹6,000) is met, with only ₹148 to spare.
- Power parts are 45.9% of the cost. A cost reduction effort should start there: a smaller battery, checked against the autonomy requirement.
- The water tank is reused, so it is not listed. Say this in the report: a new user may need to buy one.

> [!IMPORTANT]
> In your report, add for each line the supplier, the date of the price and the bill number. Include items borrowed from the lab at their market price, marked as borrowed, so the true cost is visible.

---

## 2. Kinds of cost

| Kind | Meaning | DripMate example |
| :--- | :--- | :--- |
| Prototype cost | What you actually spent once | Parts and test soil |
| Unit cost in volume | Cost per unit if many were made | Needs supplier quotes |
| Running cost | Per year of use | Cleaning filter, replacing probes |
| Life-cycle cost | First cost plus running and disposal cost over the life | Includes a battery replacement |

Do not quote a "mass production price" unless you have quotations for it.

---

## 3. Comparing with the alternative

**Simple payback period:**

$$\text{Payback (years)} = \frac{\text{extra first cost}}{\text{net yearly benefit}}$$

It ignores the time value of money, so it is a first check only.

### Worked example 2: is it worth it?

The alternative is a plain timer system (assumed ₹2,200). The example trial saved about 14 L of water a day.

```python
# Is DripMate (moisture control) worth it compared with a timer system?
dripmate, timer = 5852, 2200          # first cost, rupees (assumed)
saved_per_day = 14.0                  # litres, from the example field trial
days = 200                            # irrigation days in a year (assumed)
price = 100                           # rupees per cubic metre (tanker, assumed)
upkeep = 100                          # extra upkeep per year (assumed)

extra = dripmate - timer
litres = saved_per_day * days
water_value = litres / 1000 * price
net = water_value - upkeep
print(f"extra first cost      : {extra}")
print(f"water saved per year  : {litres:.0f} L")
print(f"value of that water   : {water_value:.0f} per year")
print(f"net yearly benefit    : {net:.0f}")
print(f"simple payback        : {extra/net:.1f} years")

print("\nIf one controller serves k such gardens (each extra garden adds")
print("an assumed 900 rupees of pipe, valve and probe):")
for k in (1, 2, 5, 10):
    e = extra + 900*(k - 1)
    n = k*water_value - upkeep
    print(f"k={k:2}: extra cost {e:5}, net benefit {n:5.0f}/yr, payback {e/n:5.1f} yr")
```

Output:

```text
extra first cost      : 3652
water saved per year  : 2800 L
value of that water   : 280 per year
net yearly benefit    : 180
simple payback        : 20.3 years

If one controller serves k such gardens (each extra garden adds
an assumed 900 rupees of pipe, valve and probe):
k= 1: extra cost  3652, net benefit   180/yr, payback  20.3 yr
k= 2: extra cost  4552, net benefit   460/yr, payback   9.9 yr
k= 5: extra cost  7252, net benefit  1300/yr, payback   5.6 yr
k=10: extra cost 11752, net benefit  2700/yr, payback   4.4 yr
```

**The honest conclusion**

- For **one** small terrace garden, payback is about 20 years, longer than the parts are likely to last. On water value alone it is **not** cost-effective.
- One controller shared across 5 gardens pays back in about 5.6 years.
- Other benefits (plants surviving while the owner is away, less daily labour) are real, but you must measure or clearly label them as not measured.

A negative or weak result, explained well, is better than an inflated one.

### Break-even

Break-even is where benefit equals cost. For the single garden, payback within 5 years would need a yearly net benefit of

$$\frac{3652}{5} = 730.4 \text{ rupees}$$

Adding the upkeep of ₹100, the water saved must be worth ₹830.4, which at ₹100 per cubic metre is about 8.3 cubic metres a year, roughly three times the 2.8 measured.

---

## 4. Cost-effectiveness per unit of result

When the benefit is not money, report **cost per unit of outcome**. Spread the extra cost over an assumed 5 year life and add upkeep:

$$\frac{3652/5 + 100}{2.8} = \frac{830.4}{2.8} \approx 297 \text{ rupees per cubic metre saved}$$

This is about three times the assumed tanker price of ₹100, which agrees with the payback result.

---

## 5. Ways to reduce cost

| Idea | Check before accepting |
| :--- | :--- |
| Two probes instead of three | Does one dry pot go unnoticed? |
| Smaller battery | Does R4 still pass? |
| Bare microcontroller module | Lower sleep current, but harder to assemble |
| Reuse tank and tubing | Is it clean and leak free? |

---

## 6. Common mistakes

- Leaving out wires, connectors, fuses, shipping and spares.
- Comparing your part cost with the shop price of a finished product, which includes assembly, testing, warranty and margin.
- Counting savings that were never measured.
- Ignoring battery replacement over the life.

---

## Exam notes

**Memorise**

- BOM total $=\sum q_i p_i$; add contingency.
- Payback $=$ extra cost / net yearly benefit.
- Life-cycle cost includes running and disposal.

**Likely review and viva questions**

1. *What did the prototype cost?* Give the BOM total and the contingency.
2. *Is it cost-effective?* State the comparison, the payback and the assumption that matters most.
3. *How would you make it cheaper?* Start with the largest group, and name the test you would repeat.
4. *Why is payback so long?* Water is cheap and one garden saves little; sharing the controller helps.
5. *What does simple payback ignore?* Time value of money and benefits after the payback point.
