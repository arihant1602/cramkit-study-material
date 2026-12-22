---
title: "Linux Commands and Shell Scripting"
summary: "Everyday Linux commands for files, text, processes and permissions, redirection and pipes, and the basics of bash scripting with a working script."
---

# Linux Commands and Shell Scripting

The **shell** is a command interpreter. A **shell script** is a file of commands that the shell runs in order, with variables, conditions and loops.

---

## 1. Files and Directories

| Command | Does | Example |
| :--- | :--- | :--- |
| `pwd` | print working directory | `pwd` |
| `ls` | list | `ls -la` |
| `cd` | change directory | `cd ..` |
| `mkdir`, `rmdir` | make or remove empty directory | `mkdir -p a/b` |
| `cp`, `mv`, `rm` | copy, move or rename, delete | `cp -r src backup` |
| `touch` | create empty file or update time | `touch a.txt` |
| `find` | search the tree | `find . -name "*.c"` |
| `man` | manual page | `man ls` |

## 2. Viewing and Processing Text

| Command | Does | Example |
| :--- | :--- | :--- |
| `cat`, `less` | show a file | `less log.txt` |
| `head`, `tail` | first or last lines | `tail -n 5 log.txt` |
| `wc` | count lines, words, bytes | `wc -l a.txt` |
| `grep` | lines matching a pattern | `grep -n main a.c` |
| `sort`, `uniq` | order, drop adjacent repeats | `sort a \| uniq -c` |
| `cut`, `awk`, `sed` | pick fields, process, edit | `cut -d: -f1 /etc/passwd` |

## 3. Processes, Permissions and System

| Command | Does |
| :--- | :--- |
| `ps -ef`, `top` | list processes |
| `kill PID` | send a signal (default TERM) |
| `cmd &`, `jobs`, `fg` | run in background and manage |
| `chmod`, `chown` | change permissions or owner |
| `df -h`, `du -sh` | disk space, directory size |
| `uname -a`, `whoami` | system and user information |

### Permissions

`rwx` for owner, group, others. Read = 4, write = 2, execute = 1.

| Octal | Symbolic | Meaning |
|:---:|:---:|:---:|
| 755 | rwxr-xr-x | owner all, others read and run |
| 644 | rw-r--r-- | owner read and write, others read |
| 600 | rw------- | private file |
| 640 | rw-r----- | group may read |

## 4. Redirection and Pipes

| Syntax | Effect |
| :--- | :--- |
| `cmd > f` | standard output to file, overwrite |
| `cmd >> f` | append |
| `cmd < f` | input from file |
| `cmd 2> f` | standard error to file |
| `a \| b` | output of `a` becomes input of `b` |
| `a && b`, `a \|\| b` | run `b` only if `a` succeeded, or failed |

---

## 5. Script Basics

| Feature | Syntax |
| :--- | :--- |
| First line | `#!/usr/bin/env bash` |
| Variable | `x=5` (no spaces), use `"$x"` |
| Arguments | `$1`, `$2`, `$#`, `$@` |
| Arithmetic | `$((x + 1))` |
| Condition | `if [ "$x" -gt 3 ]; then ...; fi` |
| Loop | `for f in *.txt; do ...; done` and `while read -r line; do ...; done` |
| Function | `name() { ...; }` |
| Exit status | `$?` (0 means success) |

Run with `bash script.sh`, or `chmod +x script.sh` then `./script.sh`.

---

## 6. Worked Script

It creates its own folder, processes a small data file and cleans up.

```bash
#!/usr/bin/env bash
set -u

mkdir -p lab && cd lab
printf 'ravi 72\nmeena 91\njohn 48\nsara 85\n' > marks.txt

echo "lines: $(wc -l < marks.txt)"
echo "--- sorted by mark, highest first"
sort -k2 -nr marks.txt
echo "--- names with mark at least 70"
awk '$2 >= 70 {print $1}' marks.txt
echo "--- lines containing 'a'"
grep -c 'a' marks.txt

total=0
while read -r name mark; do
    total=$((total + mark))
done < marks.txt
echo "total = $total, average = $((total / 4))"

is_even() { (( $1 % 2 == 0 )); }
for n in 3 4; do
    if is_even "$n"; then echo "$n is even"; else echo "$n is odd"; fi
done

chmod 640 marks.txt
ls -l marks.txt | cut -c1-10
cd .. && rm -r lab
```

Output:

```text
lines: 4
--- sorted by mark, highest first
meena 91
sara 85
ravi 72
john 48
--- names with mark at least 70
ravi
meena
sara
--- lines containing 'a'
3
total = 296, average = 74
3 is odd
4 is even
-rw-r-----
```

Check the arithmetic: $72 + 91 + 48 + 85 = 296$ and $296 / 4 = 74$. Bash arithmetic is integer only.

---

## 7. Second Example: A Pipeline Step by Step

Task: find the most frequent word in `words.txt`.

```bash
# not runnable alone: needs words.txt
tr -s ' ' '\n' < words.txt | sort | uniq -c | sort -nr | head -n 1
```

| Stage | Effect on the text `b a b c a b` |
| :--- | :--- |
| `tr -s ' ' '\n'` | one word per line |
| `sort` | `a a b b b c` |
| `uniq -c` | `2 a`, `3 b`, `1 c` |
| `sort -nr` | `3 b`, `2 a`, `1 c` |
| `head -n 1` | `3 b` |

---

## Common Mistakes

- **`x = 5`** runs a command called `x`. Write `x=5`.
- **Unquoted variables** split on spaces. Write `"$file"`.
- **`uniq` without `sort`** removes only adjacent duplicates.
- **`rm -r` with an empty variable** can delete too much. Check variables first.

---

## Exam notes

**Memorise**

- r = 4, w = 2, x = 1.
- `>` overwrites, `>>` appends, `|` pipes, `2>` redirects errors.
- `$?` is the last exit status.

**Likely questions**

1. **What does `chmod 754 f` give?**
   - Owner `rwx`, group `r-x`, others `r--`.

2. **Script condition to check a file exists?**
   - `if [ -f "$f" ]; then echo yes; fi`

3. **Difference between `>` and `>>`?**
   - Overwrite against append.

4. **How do you count files ending in `.c` here?**
   - `ls *.c | wc -l`, or `find . -maxdepth 1 -name "*.c" | wc -l`.
