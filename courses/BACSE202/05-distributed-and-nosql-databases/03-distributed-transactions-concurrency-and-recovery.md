---
title: "Distributed Transactions, Concurrency Control and Recovery"
summary: "Global transactions, two-phase and three-phase commit with failure handling, distributed concurrency control, deadlock detection and site recovery."
---

# Distributed Transactions, Concurrency Control and Recovery

A **global transaction** accesses data at several sites. Its part at one site is a **subtransaction**. It must be atomic as a whole: every site commits, or every site aborts.

---

## 1. Components

- **Coordinator:** the transaction manager that drives the global transaction, usually at the site where it started.

- **Participants:** the sites doing the work, each with a local transaction manager, lock manager and log.

A local commit at each site is not enough. One site could commit while another fails, so a **commit protocol** is needed.

---

## 2. Two-Phase Commit (2PC)

```mermaid
sequenceDiagram
    participant C as Coordinator
    participant P as Participant
    C->>P: prepare
    Note over P: force log, then ready
    P->>C: vote yes
    Note over C: force commit record
    C->>P: global commit
    Note over P: commit and release locks
    P->>C: ack
```

### Phase 1: voting

1. The coordinator logs `begin_commit` and sends `prepare` to all participants.
2. A participant that can commit forces its log records and a `ready` record to disk, then votes **yes**.
3. Otherwise it logs `abort` and votes **no**.

After voting yes, a participant has **given up the right to abort on its own**.

### Phase 2: decision

1. If **all** vote yes, the coordinator forces `commit` to its log. This is the **commit point**. Otherwise it logs `abort`.
2. It sends the decision to all participants.
3. Each participant applies it, logs it, releases locks and sends `ack`.
4. When all acks arrive, the coordinator logs `end_of_transaction`.

A timeout while waiting for a vote counts as **no**.

### Message count

For $n$ participants: prepare, vote, decision and ack each take $n$ messages, so **$4n$** in total.

### Failures

| Who fails, when | Outcome |
| :--- | :--- |
| Participant before voting | Coordinator times out and aborts |
| Participant after voting yes | On recovery it sees `ready` and asks for the decision |
| Coordinator before any prepare reaches a participant | Participant may abort on its own |
| Coordinator after participants vote yes | Participants are **blocked** |

### The blocking problem

A participant in the `ready` state cannot decide alone: the coordinator might have logged commit or abort. It keeps its locks until it learns the decision.

It can first ask the other participants (the **cooperative termination protocol**). If any one has committed or aborted, or has not yet voted, a decision follows. If **all** are only `ready` and the coordinator is down, they stay blocked.

---

## 3. Three-Phase Commit (3PC)

3PC splits the second phase so that no site commits while another is still uncertain.

```mermaid
stateDiagram-v2
    [*] --> Initial
    Initial --> Ready: "prepare, vote yes"
    Initial --> Aborted: "vote no"
    Ready --> PreCommit: "pre-commit received"
    Ready --> Aborted: "abort received"
    PreCommit --> Committed: "do-commit received"
    Committed --> [*]
    Aborted --> [*]
```

| Phase | Coordinator sends | Participant replies |
| :--- | :--- | :--- |
| 1. Can commit | `prepare` | yes or no |
| 2. Pre-commit | `pre-commit` if all said yes | ack |
| 3. Do commit | `commit` | ack |

### Termination when the coordinator fails

The surviving participants elect a new coordinator and compare states.

- Any site `committed` → commit.
- Any site `aborted` → abort.
- Any site in `pre-commit` → finish the commit (first bring the others to pre-commit).
- All only `ready` → abort, which is safe because no site can have committed.

### Limits

3PC is **non-blocking** only if failures are site crashes with reliable, bounded-delay communication and at least one site stays up. A **network partition** can still make the two sides decide differently. It also costs about $6n$ messages, so it is rarely used.

| | 2PC | 3PC |
| :--- | :--- | :--- |
| Phases | 2 | 3 |
| Messages for $n$ participants | $4n$ | $6n$ |
| Blocking on coordinator failure | Possible | Avoided under the assumptions above |
| Used in practice | Widely | Rarely |

---

## 4. Distributed Concurrency Control

2PL can still be used, but the system must decide **who holds the lock** for a replicated item.

| Method | Lock manager for item `X` | Strength | Weakness |
| :--- | :--- | :--- | :--- |
| Primary site | One site for all items | Simple | Bottleneck and single point of failure |
| Primary site with backup | Primary, mirrored to a backup | Fast takeover | Extra messages per lock |
| Primary copy | A chosen copy of each item, spread over sites | Load is shared | Failure handling per item; more complex |
| Voting | No distinguished copy; lock needs a majority of copies | No central point | Most messages |

If the coordinator fails and there is no backup, the surviving sites **elect** a new one.

### Quorum-based voting

With $N$ copies, read quorum $R$ and write quorum $W$:

$$R + W > N \quad \text{and} \quad 2W > N$$

The first rule makes every read overlap the latest write. The second stops two writes succeeding at once. With $N = 5$, $W = 3$ and $R = 3$ satisfies both.

### Distributed timestamp ordering

Timestamps are made unique by pairing a local counter with the site id, such as `(counter, site)`.

---

## 5. Distributed Deadlock

Each site's wait-for graph may be acyclic while the combined graph has a cycle.

- Site 1: `T1` waits for `T2`.
- Site 2: `T2` waits for `T1`.

| Approach | How |
| :--- | :--- |
| Centralized | One site collects all local graphs; may report false deadlocks from stale data |
| Hierarchical | Detectors arranged by region |
| Distributed (probe or edge chasing) | A probe message follows waiting edges; if it returns to its origin, there is a cycle |

Wait-die and wound-wait also work, because global timestamps give one order.

---

## 6. Distributed Recovery

A missing reply is ambiguous. The cause may be:

1. the request was lost;
2. the remote site crashed;
3. the reply was lost.

The sender cannot tell these apart by timeout alone.

### When a site recovers

1. Run local recovery from its log.
2. For transactions left in the `ready` state (**in doubt**), ask the coordinator or other participants.
3. Bring stale replicas up to date before serving requests.

---

## 7. Common Mistakes

- **Saying 2PC and 2PL are related phases.** 2PC is about atomic commit; 2PL is about isolation.

- **Thinking a participant that voted yes can still abort.** It cannot.

- **Claiming 3PC handles partitions.** It does not.

- **Placing the commit point at the last ack.** It is when the coordinator forces the commit record.

---

## 8. Exam Notes

### Checklist

- [ ] 2PC phases, logs and failure cases
- [ ] Why 2PC blocks
- [ ] 3PC pre-commit state and its assumptions
- [ ] Primary site, primary copy, voting
- [ ] Quorum conditions
- [ ] Distributed deadlock detection

### Likely Questions

1. **When is a 2PC participant blocked?**
   - After voting yes, when it cannot learn the decision.

2. **What does the pre-commit phase add?**
   - It tells every participant that all voted yes before any of them commits.

3. **Is `N = 5, R = 2, W = 3` safe?**
   - No. `R + W = 5` is not greater than 5, so a read may miss the latest write.
