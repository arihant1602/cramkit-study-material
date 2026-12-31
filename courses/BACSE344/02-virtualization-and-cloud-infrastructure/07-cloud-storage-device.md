---
title: "Cloud Storage Device"
summary: "Storage levels, storage interfaces, redundancy and AWS storage services."
---

# Cloud Storage Device

## The idea in plain language

Cloud storage is disk space you rent. Behind it are many real disks, replicated and pooled. You choose how you want to see it: as a disk, a folder, a bucket of objects or a database.

## Definition

The **cloud storage device** mechanism represents storage devices designed specifically for cloud-based provisioning. Instances can be virtualised, and can usually be given in fixed increments for pay-per-use billing.

A main concern is the security, integrity and confidentiality of data, which also raises legal issues when data is stored across regions.

## Storage levels

| Level | Unit | Access |
|---|---|---|
| **Files** | Files in folders | Hierarchical path |
| **Blocks** | Fixed size blocks | Lowest level, closest to the hardware, the smallest unit that can be accessed individually |
| **Datasets** | Table, delimited or record sets | Query |
| **Objects** | Data plus metadata, as a web resource | HTTP API by key |

Each level has a matching **technical interface**:

- **Network storage interfaces**: SCSI and iSCSI for blocks; NFS and SMB for files. Block storage usually performs better; file storage is often less efficient.
- **Object storage interfaces**: web APIs, REST or SOAP. An example of a standard is SNIA's CDMI.
- **Database storage interfaces**: a query language. **Relational** (SQL, strong consistency, normalised) versus **non-relational** (looser schema, scales out, may offer eventual consistency).

## AWS examples

| Service | Type | Typical use |
|---|---|---|
| EBS | Block | Disk of an EC2 instance, within one Availability Zone |
| EFS | File (NFS) | Shared folder for many instances |
| S3 | Object | Backups, images, static sites; designed for 99.999999999% durability |
| RDS | Relational database | Transactions |
| DynamoDB | Non-relational | Key-value at large scale |

## Redundancy with RAID

| Level | Idea | Usable capacity with 6 disks of 4 TB | Survives |
|---|---|---|---|
| RAID 0 | Striping | 24 TB | No failure |
| RAID 10 | Mirrored pairs, striped | 12 TB | One per pair |
| RAID 5 | One parity disk's worth | 20 TB | Any 1 |
| RAID 6 | Two parity disks' worth | 16 TB | Any 2 |

**Durability** is the chance data is not lost. **Availability** is the chance it can be reached now. They are different.

## Worked example 1: throughput from IOPS

A volume gives 3000 IOPS with 16 KiB requests.

$$\text{Throughput} = 3000 \times 16 \text{ KiB} = 48000 \text{ KiB/s} \approx 46.9 \text{ MiB/s}$$

Larger requests raise throughput until the volume's throughput limit is reached.

## Worked example 2: moving data

Copying 2 TB (decimal) over a 1 Gbps link at full speed:

$$t = \frac{2 \times 10^{12} \times 8}{10^9} = 16000 \text{ s} \approx 4.4 \text{ hours}$$

This is why very large migrations are sometimes done by shipping storage devices.

## Protecting stored data

- **Encryption at rest** with keys held in a key management service.
- **Access control** by identity policies; block public access to buckets unless intended.
- **Versioning** so an overwrite or delete can be undone.
- **Lifecycle rules** that move old data to cheaper archive classes.

## Worked example 3: lifecycle saving

10 TB (10000 GB) of logs: only the newest 1000 GB is read often. Assume Rs 2 per GB-month for standard and Rs 0.40 for archive. All standard: $10000 \times 2 = 20000$. With lifecycle: $1000 \times 2 + 9000 \times 0.40 = 2000 + 3600 = 5600$ rupees a month. Archive classes add retrieval charges and delay, so keep frequently read data out of them.

## Common mistakes

- Treating S3 as a mounted disk. It is object storage accessed by API.
- Confusing RAID with backup. RAID does not protect against deletion or corruption.
- Mixing bits and bytes in transfer time.

## Exam notes

**Memorise**

- [ ] Files, blocks, datasets, objects
- [ ] Block, object, database interfaces
- [ ] EBS, EFS, S3

**Likely questions**

1. **Which storage level is closest to hardware?**
   Block.
2. **Which suits millions of photos served over the web?**
   Object storage.
3. **Relational versus non-relational?**
   Fixed schema with SQL and joins, versus flexible schema designed to scale out.
