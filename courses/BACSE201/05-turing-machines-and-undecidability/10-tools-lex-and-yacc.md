---
title: "Tools LEX and YACC"
summary: "Writing scanners with LEX and parsers with YACC, with a token counter and a calculator that were built with flex and bison and run."
---

# Tools: LEX and YACC

**LEX** generates a scanner from regular expressions. **YACC** generates an LALR(1) parser from a grammar. The free versions are **flex** and **bison**.

```mermaid
flowchart LR
    L["file.l"] --> FX["flex"] --> LC["lex.yy.c"] --> CC["gcc"]
    Y["file.y"] --> BS["bison -d"] --> YC["file.tab.c and header"] --> CC
    CC --> EXE["executable"]
```

---

## 1. Structure of a File

Both use three sections separated by `%%`:

```text
definitions
%%
rules
%%
user code
```

### LEX essentials

| Item | Meaning |
| :--- | :--- |
| `yytext`, `yyleng` | matched text and its length |
| `yylex()` | runs the scanner |
| `yywrap()` | called at end of input |
| `ECHO` | print the match |

**Rules:** longest match wins; on a tie the **earlier** rule wins.

---

## 2. Worked Example 1: A Token Counter

```lex
%{
#include <stdio.h>
int ids = 0, nums = 0, kws = 0, ops = 0, lines = 0;
%}
%option noyywrap noinput nounput
letter  [A-Za-z_]
digit   [0-9]
%%
"/*"([^*]|\*+[^*/])*\*+"/"   { /* skip comment */ }
int|float|if|else|while      { kws++;  printf("KEYWORD  %s\n", yytext); }
{letter}({letter}|{digit})*  { ids++;  printf("ID       %s\n", yytext); }
{digit}+(\.{digit}+)?        { nums++; printf("NUMBER   %s\n", yytext); }
"<="|">="|"=="|[-+*/=<>]     { ops++;  printf("OPERATOR %s\n", yytext); }
\n                           { lines++; }
[ \t;(){},]                  { }
.                            { printf("UNKNOWN  %s\n", yytext); }
%%
int main(void) {
    yylex();
    printf("keywords=%d ids=%d numbers=%d operators=%d lines=%d\n",
           kws, ids, nums, ops, lines);
    return 0;
}
```

```bash
flex count.l && gcc lex.yy.c -o count && ./count < in.txt
```

Input:

```text
int iffy = 10; /* note */
if (iffy >= 2.5) iffy = iffy - 1;
@
```

Real output:

```text
KEYWORD  int
ID       iffy
OPERATOR =
NUMBER   10
KEYWORD  if
ID       iffy
OPERATOR >=
NUMBER   2.5
ID       iffy
OPERATOR =
ID       iffy
OPERATOR -
NUMBER   1
UNKNOWN  @
keywords=2 ids=4 numbers=3 operators=4 lines=3
```

- `iffy` is one `ID`, not `if` followed by `fy` (longest match).
- `if` is a `KEYWORD`, although it also matches the identifier rule (earlier rule wins).

---

## 3. YACC Essentials

| Item | Meaning |
| :--- | :--- |
| `%token` | declares terminals |
| `%left`, `%right`, `%nonassoc` | associativity; **later lines bind tighter** |
| `$$`, `$1`, `$2` | value of the left side and of the right side symbols |
| `yyparse()` | runs the parser; calls `yylex()` for tokens |
| `yyerror()` | called on a syntax error |
| `yylval` | value of the current token |
| `error` | special token for recovery |

---

## 4. Worked Example 2: A Calculator

**Scanner** `calc.l`:

```lex
%{
#include <stdlib.h>
#define YYSTYPE double
#include "calc.tab.h"
%}
%option noyywrap noinput nounput
%%
[0-9]+(\.[0-9]+)?   { yylval = atof(yytext); return NUMBER; }
[ \t]               { }
\n                  { return '\n'; }
.                   { return yytext[0]; }
%%
```

**Parser** `calc.y`:

```yacc
%{
#include <stdio.h>
#define YYSTYPE double
int yylex(void);
void yyerror(const char *s) { printf("%s\n", s); }
%}
%token NUMBER
%left '+' '-'
%left '*' '/'
%right UMINUS
%%
input : /* empty */
      | input line
      ;
line  : '\n'
      | expr '\n'        { printf("= %g\n", $1); }
      | error '\n'       { yyerrok; }
      ;
expr  : NUMBER
      | expr '+' expr    { $$ = $1 + $3; }
      | expr '-' expr    { $$ = $1 - $3; }
      | expr '*' expr    { $$ = $1 * $3; }
      | expr '/' expr    { $$ = $1 / $3; }
      | '-' expr %prec UMINUS { $$ = -$2; }
      | '(' expr ')'     { $$ = $2; }
      ;
%%
int main(void) { return yyparse(); }
```

```bash
bison -d calc.y && flex calc.l && gcc calc.tab.c lex.yy.c -o calc && ./calc < calc.txt
```

Input:

```text
2+3*4
(2+3)*4
9-4-2
-3+10/4
2+*3
7
```

Real output:

```text
= 14
= 20
= 3
= -0.5
syntax error
= 7
```

- `%left` gives `9-4-2` the value 3.
- `%prec UMINUS` makes unary minus bind tightest.
- After the bad line, `error '\n'` recovers and parsing continues.

---

## 5. Conflicts

Removing the `%left` and `%right` lines (and `%prec`) from `calc.y` makes the grammar ambiguous. bison reports:

```text
amb.y: warning: 20 shift/reduce conflicts [-Wconflicts-sr]
amb.y: note: rerun with option '-Wcounterexamples' to generate conflict counterexamples
```

| Conflict | Default resolution |
| :--- | :--- |
| shift/reduce | **shift** |
| reduce/reduce | the rule written **first** |

Use `bison -v` to get a `.output` file listing states and items.

---

## 6. Common Mistakes

- Forgetting `%%` or indenting a rule pattern.
- Keywords written after the identifier rule.
- Not declaring `YYSTYPE` consistently in scanner and parser.
- Ignoring conflict warnings.
- Missing `yywrap` (define it or use `%option noyywrap`).

---

## Exam notes

**Memorise**

- Three sections; `yytext`, `yylval`, `$$`, `$1`.
- Build commands and conflict defaults.

**Likely questions**

1. What does LEX generate?
   - `lex.yy.c`, containing `yylex()`.
2. What kind of parser does YACC build?
   - LALR(1).
3. How do LEX and YACC communicate?
   - The parser calls `yylex()`, which returns a token code and sets `yylval`.
4. Which binds tighter, a `%left` listed first or last?
   - Last.
