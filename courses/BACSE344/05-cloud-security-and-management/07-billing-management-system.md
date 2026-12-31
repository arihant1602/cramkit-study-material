---
title: "Billing Management System"
summary: "Collecting usage, pricing models, computing a cloud bill and controlling cost."
---

# Billing Management System

## The idea in plain language

A meter records use, a price list gives rates and a system multiplies them into an invoice.

## Definition

The billing management system mechanism is dedicated to **collecting and processing usage data** for provider accounting and consumer billing. It relies on **pay-per-use monitors** to gather runtime usage data, which is stored in a repository that the system draws from for billing, reporting and invoicing.

It can use different pricing policies and models, per consumer or per resource.

```mermaid
flowchart LR
    R["Resources"] --> M["Pay per use monitor"] --> D[("Usage log")] --> B["Pricing and contract manager"] --> I["Invoice"]
```

## Pricing models

| Model | Charge | Example |
|---|---|---|
| Pay per use | By measured quantity | VM hours, GB transferred |
| Flat rate | Fixed per period | SaaS monthly seat |
| Pay per allocation | For reserved capacity whether used or not | Provisioned disk |
| Tiered | Unit price falls with volume | Storage bands |
| Committed | Discount for a term | Reserved instances |
| Spot | Cheap, can be interrupted | Batch jobs |

## Worked example 1: a monthly bill

Illustrative rates: VM Rs 8 per hour, storage Rs 7 per GB-month, outbound data Rs 9 per GB after a free 100 GB, tax 18%.

A consumer runs 3 VMs all month (730 h), stores 500 GB and sends 1200 GB out.

| Item | Calculation | Rs |
|---|---|---|
| Compute | $3 \times 730 \times 8$ | 17,520 |
| Storage | $500 \times 7$ | 3,500 |
| Transfer | $(1200 - 100) \times 9$ | 9,900 |
| Subtotal | | 30,920 |
| With 18% tax | $30920 \times 1.18$ | 36,485.60 |

## Worked example 2: tiered pricing

Rates: first 100 GB at Rs 4, next 400 GB at Rs 3, beyond that Rs 2. For 700 GB:

$$100 \times 4 + 400 \times 3 + 200 \times 2 = 400 + 1200 + 400 = 2000$$

## Controlling cost

- **Right size**: match instance size to measured use.
- Switch off idle and test resources; delete unattached disks.
- Commit for steady load, use spot for tolerant jobs.
- **Tag** resources by team, set **budgets** and alerts.
- Watch data egress.

AWS tools: Cost Explorer, Budgets, Cost and Usage Reports. The discipline of managing cloud spend together with engineering and finance is often called **FinOps**.

## Chargeback and showback

Inside an organisation, **showback** reports each team's cloud cost and **chargeback** bills it to the team's budget. Both depend on tagging resources.

## Worked example 3: forgotten resources

A test environment with 4 VMs at Rs 8 per hour is left running all month: $4 \times 730 \times 8 = 23360$ rupees. Run only 10 hours on 22 working days it costs $4 \times 220 \times 8 = 7040$, a saving of Rs 16,320.

## Accuracy and disputes

Usage records should be timestamped, complete and tamper resistant, because both sides rely on them. Consumers should compare the invoice with their own monitoring and use budget alerts, for example at 50%, 80% and 100% of a monthly budget of Rs 50,000, which are Rs 25,000, 40,000 and 50,000.

## Common mistakes

- Charging a stopped VM's disks as zero. Storage is still billed.
- Applying a tier rate to the whole quantity instead of each band.
- Confusing the usage monitor (collects) with the billing system (prices).

## Exam notes

**Memorise**

- [ ] Pay-per-use monitor, repository, billing
- [ ] Pricing models

**Likely questions**

1. **What feeds the billing system?**
   Pay-per-use monitors.
2. **Difference between pay per use and pay per allocation?**
   Charged for what is consumed versus what is reserved.
