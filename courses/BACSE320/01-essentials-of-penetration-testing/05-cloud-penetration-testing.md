---
title: "Cloud Penetration Testing"
summary: "Shared responsibility, provider rules, the common cloud misconfigurations and how to detect and fix them."
---

# Cloud Penetration Testing

## The idea in plain language

In the cloud you rent someone else's computers. You may test **what you configured**, not the provider's hardware or other customers. Most cloud breaches come from mistakes in configuration and identity, not from breaking the provider.

## Shared responsibility model

| Layer | IaaS (virtual machines) | PaaS (managed runtime) | SaaS (ready application) |
|---|---|---|---|
| Data and access rights | Customer | Customer | Customer |
| Application code | Customer | Customer | Provider |
| Operating system | Customer | Provider | Provider |
| Virtualisation, hardware, buildings | Provider | Provider | Provider |

## Rules before testing

- Written authorisation from the account owner, naming accounts, regions and resources.
- Follow the **provider's penetration testing policy**. Major providers allow testing of many of your own resources but prohibit denial of service and anything affecting other tenants. Policies change, so read the current one.
- A SaaS product belongs to the vendor: you normally may not test it at all without their permission.

## Common weaknesses

| Weakness | Example | Fix |
|---|---|---|
| Public storage | A bucket of documents readable by anyone | Block public access; grant per identity |
| Over-privileged identity | A function with `"Action": "*"` | Least privilege |
| Leaked access keys | Key committed to a public repository | Rotate; use short-lived roles; secret scanning |
| Open management ports | SSH or database open to `0.0.0.0/0` | Restrict source addresses or use a bastion |
| Metadata service abuse | A server side request forgery reads instance credentials | Require the session-token metadata protocol (IMDSv2 on AWS); validate outbound URLs |
| Missing logs | No audit trail | Enable audit logging in all regions |
| No multi-factor authentication | Stolen password gives full console | MFA, especially on administrators |

## Method

1. **Inventory**: list accounts, resources and public endpoints.
2. **Configuration review** (white box): compare with a benchmark such as CIS. Tools: Prowler, ScoutSuite.
3. **Identity analysis**: who can do what, and can a low role grant itself more?
4. **External testing** of exposed applications and APIs.
5. **Report** with the exact resource and the exact policy change.

## Worked example: reading a policy

A web server role in a lab account has this policy.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": "s3:*", "Resource": "*" }
  ]
}
```

**Finding**: the server only needs to read product images, but it can read, delete and re-configure every bucket. If the web application is compromised, all storage is compromised.

**Fixed**:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::lab-product-images/*"
    }
  ]
}
```

One action on one path. A read-only check of your own account:

```bash
aws sts get-caller-identity
aws s3api get-public-access-block --bucket lab-product-images
```

## Detection and defence

**Detection**

- Audit logs (CloudTrail, Azure Activity Log, Google Cloud Audit Logs): new access keys, permission changes, logging switched off, calls from unusual locations.
- Threat detection services flag credential use from outside the expected network.
- Cost alerts catch sudden resource creation, such as unauthorised mining.

**Defence**

- Least privilege and roles instead of long-lived keys.
- MFA; a separate, rarely used root or global administrator account.
- Infrastructure as code with automated policy checks before deployment.
- Encrypt data at rest and in transit; block public access by default.
- Continuous posture management rather than a yearly review.

## Cloud versus traditional testing

| Point | Traditional network | Cloud |
|---|---|---|
| Perimeter | Firewalls | Identity and API permissions |
| Assets | Fairly stable | Created and destroyed in minutes |
| Permission needed | Owner | Owner, within provider policy |
| Main failures | Unpatched hosts | Misconfiguration, keys, IAM |

## Common mistakes

- Assuming the provider secures your data and permissions.
- Running a stress test that violates the provider policy.
- Deleting a leaked key from the repository but not rotating it.
- Testing only virtual machines and ignoring identity and storage.

## Exam notes

**Memorise**

- [ ] Shared responsibility for IaaS, PaaS, SaaS
- [ ] Public storage, excessive IAM rights, leaked keys, open ports
- [ ] Least privilege, MFA, audit logs

**Likely questions**

1. **Who patches the operating system in IaaS?**
   The customer.
2. **What should be done when an access key leaks?**
   Revoke or rotate it immediately, review the audit log for its use, then remove it from the code history.
3. **Why is identity called the new perimeter?**
   Resources are reached through APIs, so permissions decide who gets in.
4. **What may not be tested in a public cloud?**
   The provider's infrastructure, other tenants, and denial of service.
