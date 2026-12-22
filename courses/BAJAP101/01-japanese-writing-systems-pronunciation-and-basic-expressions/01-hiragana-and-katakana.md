---
title: "Hiragana and Katakana: The Japanese Kana Scripts"
summary: "Complete guide to Japanese writing systems, all 46 Hiragana and Katakana gojūon characters, dakuten, handakuten, yōon, confusing pairs, loanword rules, and stroke-order basics."
---

## 1. Plain-Language Intuition: Why Does Japanese Use Multiple Scripts?

Think of English for a moment: you already read **two** visual forms of the same alphabet (UPPERCASE and lowercase) plus **symbols** (`&`, `5`, `%`, `\$`). Japanese takes that same idea further because it does **not** use spaces between words. Having three distinct scripts—**Hiragana**, **Katakana**, and **Kanji**—acts like built-in color-coding that lets your eyes instantly tell where one word ends and the next begins, and whether a word is native, borrowed, or grammatical.

**Romaji** (literally "Roman letters") is not a true Japanese writing system—it is simply a way to spell Japanese sounds using the Latin alphabet (`a, b, c`) so beginners can pronounce words and type on standard keyboards.

| Script | Origin | Visual Style | Inventory Size | Primary Uses | Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hiragana** (ひらがな) | Simplified cursive forms of Chinese characters (c. 9th century) | Rounded, flowing, soft curves | 46 basic kana | Native Japanese words, grammar particles (`は`, `を`, `に`), verb/adjective endings (*okurigana*), reading aids (*furigana*) | `わたし` (*watashi*, I), `たべます` (*tabemasu*, eat) |
| **Katakana** (カタカナ) | Fragments/parts of Chinese characters (c. 9th century) | Angular, straight lines, sharp corners | 46 basic kana | Foreign loanwords (*gairaigo*), foreign names/places, onomatopoeia, scientific names, visual emphasis (like English *italics*) | `コーヒー` (*kōhī*, coffee), `ニューデリー` (*Nyū Derī*, New Delhi) |
| **Kanji** (漢字) | Logographic characters imported from China (from c. 5th century) | Dense, structured strokes carrying meaning | Thousands (2,136 *Jōyō Kanji* for literacy; 100 targeted in BAJAP101) | Content words: nouns, verb stems, adjective stems, Japanese names | `私` (I), `食` (eat), `日` (sun/day) |
| **Romaji** (ローマ字) | Latin alphabet | Familiar A–Z letters | 26 letters | Beginner textbooks, train/street signs for visitors, computer/phone IME typing, brand logos | `watashi`, `Tōkyō` |

Notice how a single natural sentence blends all three Japanese scripts smoothly without a single space:

```mermaid
flowchart LR
    A["私は (Kanji + Hiragana: topic 'I')"] --> B["コーヒー (Katakana: loanword 'coffee')"]
    B --> C["を (Hiragana: object particle)"]
    C --> D["飲みます (Kanji stem + Hiragana okurigana: 'drink')"]
    D --> E["。 (Japanese full stop)"]
```

- **Furigana (ふりがな):** Small Hiragana printed above (horizontal text) or to the right of (vertical text) a Kanji to show its pronunciation, such as writing `わたし` above `私`.
- **Okurigana (送り仮名):** Hiragana attached after a Kanji to complete a verb or adjective and show its tense/conjugation—for example, in `食べます` (*tabemasu*, eat), `食` carries the meaning "eat" and `べます` is the okurigana.
- **Note on Romaji systems:** This course uses **Modified Hepburn** romanization (the standard in most JLPT N5 and Marugoto materials), which writes `shi`, `chi`, `tsu`, `fu`, `ji`, and marks long vowels with a macron (`ā`, `ī`, `ū`, `ē`, `ō`). Older **Kunrei-shiki** / **Nihon-shiki** systems write `si`, `ti`, `tu`, `hu`, `zi` instead; you may occasionally see those in passports, railway names, or typing rules (for example, typing `ti` produces `ち` on a Japanese IME).

> [!TIP]
> Think of **Hiragana** as the "glue and core" of Japanese and **Katakana** as the "imported/highlighted words." A Hiragana syllable and its matching Katakana syllable always represent the **exact same sound**—only the visual shape and usage context change (just like `a` and `A`).

---

## 2. The Complete Gojūon (五十音) Charts — 46 Basic Characters Each

**Gojūon** literally means **"fifty sounds"**: the traditional grid arranges 10 consonant rows (`∅, k, s, t, n, h, m, y, r, w`) across 5 vowel columns (`a, i, u, e, o`), creating $10 \times 5 = 50$ theoretical slots. Five of those slots (`yi`, `ye`, `wi`, `wu`, `we`) are empty in modern Japanese (obsolete characters `ゐ/ヰ` *wi* and `ゑ/ヱ` *we* were dropped in the 1946 spelling reform), leaving $50 - 5 = 45$ syllables, plus the standalone syllabic nasal **`ん` / `ン` (*n*)** = **46 basic characters** in each script.

> [!NOTE]
> The traditional Japanese vowel order is **a – i – u – e – o** (NOT English *a – e – i – o – u*). Every Japanese dictionary, phonebook, and chart follows this exact sequence.

### 2.1 Complete Hiragana Gojūon Chart (46 Characters)

| Row | `a` | `i` | `u` | `e` | `o` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Vowel (`∅`)** | あ (*a*) | い (*i*) | う (*u*) | え (*e*) | お (*o*) |
| **`k`** | か (*ka*) | き (*ki*) | く (*ku*) | け (*ke*) | こ (*ko*) |
| **`s`** | さ (*sa*) | **し (*shi*)** | す (*su*) | せ (*se*) | そ (*so*) |
| **`t`** | た (*ta*) | **ち (*chi*)** | **つ (*tsu*)** | て (*te*) | と (*to*) |
| **`n`** | な (*na*) | に (*ni*) | ぬ (*nu*) | ね (*ne*) | の (*no*) |
| **`h`** | は (*ha*) | ひ (*hi*) | **ふ (*fu*)** | へ (*he*) | ほ (*ho*) |
| **`m`** | ま (*ma*) | み (*mi*) | む (*mu*) | め (*me*) | も (*mo*) |
| **`y`** | や (*ya*) | — | ゆ (*yu*) | — | よ (*yo*) |
| **`r`** | ら (*ra*) | り (*ri*) | る (*ru*) | れ (*re*) | ろ (*ro*) |
| **`w`** | わ (*wa*) | — | — | — | **を (*o*)** |
| **Nasal** | **ん (*n*)** | — | — | — | — |

Count check: $5 + 5 + 5 + 5 + 5 + 5 + 5 + 3 + 5 + 2 + 1 = 46$ characters.

### 2.2 Complete Katakana Gojūon Chart (46 Characters)

| Row | `a` | `i` | `u` | `e` | `o` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Vowel (`∅`)** | ア (*a*) | イ (*i*) | ウ (*u*) | エ (*e*) | オ (*o*) |
| **`k`** | カ (*ka*) | キ (*ki*) | ク (*ku*) | ケ (*ke*) | コ (*ko*) |
| **`s`** | サ (*sa*) | **シ (*shi*)** | ス (*su*) | セ (*se*) | ソ (*so*) |
| **`t`** | タ (*ta*) | **チ (*chi*)** | **ツ (*tsu*)** | テ (*te*) | ト (*to*) |
| **`n`** | ナ (*na*) | ニ (*ni*) | ヌ (*nu*) | ネ (*ne*) | ノ (*no*) |
| **`h`** | ハ (*ha*) | ヒ (*hi*) | **フ (*fu*)** | ヘ (*he*) | ホ (*ho*) |
| **`m`** | マ (*ma*) | ミ (*mi*) | ム (*mu*) | メ (*me*) | モ (*mo*) |
| **`y`** | ヤ (*ya*) | — | ユ (*yu*) | — | ヨ (*yo*) |
| **`r`** | ラ (*ra*) | リ (*ri*) | ル (*ru*) | レ (*re*) | ロ (*ro*) |
| **`w`** | ワ (*wa*) | — | — | — | **ヲ (*o*)** |
| **Nasal** | **ン (*n*)** | — | — | — | — |

Count check: $5 + 5 + 5 + 5 + 5 + 5 + 5 + 3 + 5 + 2 + 1 = 46$ characters.

### 2.3 Three High-Priority Caution Points (*Ki o tsukemashō!* — きをつけましょう！)

Both the Hiragana and Katakana classroom reference charts highlight three points every beginner must master immediately:

1. **Irregular consonant sounds:** `し / シ` (*shi*, not "si"), `ち / チ` (*chi*, not "ti"), `つ / ツ` (*tsu*, not "tu"), `ふ / フ` (*fu*, a soft blow across both lips—not English teeth-on-lip "f"), and `ん / ン` (*n*, a full-beat syllabic nasal that can never begin a native word).
2. **The `r` row (`ら・り・る・れ・ろ` / `ラ・リ・ル・レ・ロ`):** Japanese `r` is neither an English curled `r` nor an English dark `l`. It is a single light **alveolar tap** `[ɾ]`: flick the tip of your tongue once quickly against the bumpy ridge just behind your upper front teeth (like the soft *dd*/*tt* in American English *ladder* or *water*).
3. **Homophone pairs (same sound, different spelling):**
   - `お ＝ を` and `オ ＝ ヲ`: Both are pronounced **`o`** in modern Japanese. `お / オ` is used in ordinary words (e.g., `おちゃ`, tea); `を` is reserved almost exclusively for the grammatical direct-object particle (e.g., `ほんを よみます`, read a book). `ヲ` rarely appears outside stylized Katakana texts or telegrams/all-Katakana signs.
   - `じ ＝ ぢ` and `ジ ＝ ヂ`: Both are pronounced **`ji`** (see Section 3).
   - `ず ＝ づ` and `ズ ＝ ヅ`: Both are pronounced **`zu`** (see Section 3).

---

## 3. Dakuten (゛) and Handakuten (゜) — 25 Voiced & Semi-Voiced Characters Each

Instead of inventing 25 completely new shapes for voiced consonants (`g, z, d, b`) and `p`, Japanese attaches two tiny diacritical marks to the top-right corner of four existing rows (`k, s, t, h`):

- **Dakuten (濁点 — `゛`, informally called *tenten* "dot-dot"):** Signals **voicing**—your vocal cords vibrate as you produce the consonant:
  - `k` row → **`g` row**
  - `s` row → **`z` row** (with `し` *shi* → **`じ` *ji***)
  - `t` row → **`d` row** (with `ち` *chi* → **`ぢ` *ji***, `つ` *tsu* → **`づ` *zu***)
  - `h` row → **`b` row**
- **Handakuten (半濁点 — `゜`, informally called *maru* "circle"):** Attached only to the **`h` row** to turn it into the **`p` row**. (Historically, the `h` row evolved from an ancient *p* sound, which is why `b` and `p` both derive from `h` rather than from a separate row!)

### 3.1 Complete Hiragana Dakuten & Handakuten Table (25 Characters)

| Base Row | Mark | Derived Row | `a` | `i` | `u` | `e` | `o` |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| `k` | `゛` | **`g`** | が (*ga*) | ぎ (*gi*) | ぐ (*gu*) | げ (*ge*) | ご (*go*) |
| `s` | `゛` | **`z`** | ざ (*za*) | **じ (*ji*)** | **ず (*zu*)** | ぜ (*ze*) | ぞ (*zo*) |
| `t` | `゛` | **`d`** | だ (*da*) | **ぢ (*ji*)** | **づ (*zu*)** | で (*de*) | ど (*do*) |
| `h` | `゛` | **`b`** | ば (*ba*) | び (*bi*) | ぶ (*bu*) | べ (*be*) | ぼ (*bo*) |
| `h` | `゜` | **`p`** | ぱ (*pa*) | ぴ (*pi*) | ぷ (*pu*) | ぺ (*pe*) | ぽ (*po*) |

### 3.2 Complete Katakana Dakuten & Handakuten Table (25 Characters)

| Base Row | Mark | Derived Row | `a` | `i` | `u` | `e` | `o` |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| `k` | `゛` | **`g`** | ガ (*ga*) | ギ (*gi*) | グ (*gu*) | ゲ (*ge*) | ゴ (*go*) |
| `s` | `゛` | **`z`** | ザ (*za*) | **ジ (*ji*)** | **ズ (*zu*)** | ゼ (*ze*) | ゾ (*zo*) |
| `t` | `゛` | **`d`** | ダ (*da*) | **ヂ (*ji*)** | **ヅ (*zu*)** | デ (*de*) | ド (*do*) |
| `h` | `゛` | **`b`** | バ (*ba*) | ビ (*bi*) | ブ (*bu*) | ベ (*be*) | ボ (*bo*) |
| `h` | `゜` | **`p`** | パ (*pa*) | ピ (*pi*) | プ (*pu*) | ペ (*pe*) | ポ (*po*) |

> [!IMPORTANT]
> **When do you write `ぢ / づ` instead of `じ / ず`?**
> In almost all modern Japanese words, use **`じ` (*ji*)** and **`ず` (*zu*)**—for example, `ざっし` (*zasshi*) has `ざ`, `みず` (*mizu*, water) uses `ず`, `じかん` (*jikan*, time) uses `じ`, and `ジュース` (*jūsu*, juice) uses `ジ`. Only use `ぢ` or `づ` in two specific cases:
> 1. **Repeating-sound words:** `つづく` (*tsuzuku*, to continue — `つ` + voiced `つ`), `ちぢむ` (*chijimu*, to shrink — `ち` + voiced `ち`).
> 2. **Compound words with *rendaku* (sequential voicing):** `はな` (nose) + `ち` (blood) → `はなぢ` (*hanaji*, nosebleed); `みか` (three days) + `つき` (moon) → `みかづき` (*mikazuki*, crescent moon).

---

## 4. Yōon (拗音 — Contracted Sounds) — 33 Combinations Each

**Yōon** blends an **`i`-column** consonant kana (except `い` itself and `ぢ`) with a **half-size** `ゃ / ゅ / ょ` (Hiragana) or `ャ / ュ / ョ` (Katakana). The two written characters fuse into **one single syllable and one single beat (mora)**!

- **Example:** `き` (*ki*) + small `ょ` (*yo*) → **`きょ` (*kyo*)**, pronounced rapidly as one beat (not "ki-yo").
- **Why size matters critically:**
  - Small `ょ`: `びょういん` (*byōin*, **4 morae**: `びょ・う・い・ん`) = **hospital**
  - Full-size `よ`: `びよういん` (*biyōin*, **5 morae**: `び・よ・う・い・ん`) = **beauty salon**
  - Small `ゅ`: `しゅみ` (*shumi*, **2 morae**: `しゅ・み`) = hobby
  - Full-size `ゆ`: `しゆ` (*shiyu*, **2 morae**, completely different syllable split)

### 4.1 Complete Hiragana Yōon Table (33 Combinations)

| Base Consonant | `ya` (`ゃ`) | `yu` (`ゅ`) | `yo` (`ょ`) |
| :--- | :---: | :---: | :---: |
| **`k`** (`き`) | きゃ (*kya*) | きゅ (*kyu*) | きょ (*kyo*) |
| **`s`** (`し`) | しゃ (*sha*) | しゅ (*shu*) | しょ (*sho*) |
| **`t`** (`ち`) | ちゃ (*cha*) | ちゅ (*chu*) | ちょ (*cho*) |
| **`n`** (`に`) | にゃ (*nya*) | にゅ (*nyu*) | にょ (*nyo*) |
| **`h`** (`ひ`) | ひゃ (*hya*) | ひゅ (*hyu*) | ひょ (*hyo*) |
| **`m`** (`み`) | みゃ (*mya*) | みゅ (*myu*) | みょ (*myo*) |
| **`r`** (`り`) | りゃ (*rya*) | りゅ (*ryu*) | りょ (*ryo*) |
| **`g`** (`ぎ`) | ぎゃ (*gya*) | ぎゅ (*gyu*) | ぎょ (*gyo*) |
| **`z`** (`じ`) | じゃ (*ja*) | じゅ (*ju*) | じょ (*jo*) |
| **`b`** (`び`) | びゃ (*bya*) | びゅ (*byu*) | びょ (*byo*) |
| **`p`** (`ぴ`) | ぴゃ (*pya*) | ぴゅ (*pyu*) | ぴょ (*pyo*) |

Count check: $11\text{ rows} \times 3\text{ columns} = 33$ combinations.

### 4.2 Complete Katakana Yōon Table (33 Combinations)

| Base Consonant | `ya` (`ャ`) | `yu` (`ュ`) | `yo` (`ョ`) |
| :--- | :---: | :---: | :---: |
| **`k`** (`キ`) | キャ (*kya*) | キュ (*kyu*) | キョ (*kyo*) |
| **`s`** (`シ`) | シャ (*sha*) | シュ (*shu*) | ショ (*sho*) |
| **`t`** (`チ`) | チャ (*cha*) | チュ (*chu*) | チョ (*cho*) |
| **`n`** (`ニ`) | ニャ (*nya*) | ニュ (*nyu*) | ニョ (*nyo*) |
| **`h`** (`ヒ`) | ヒャ (*hya*) | ヒュ (*hyu*) | ヒョ (*hyo*) |
| **`m`** (`ミ`) | ミャ (*mya*) | ミュ (*myu*) | ミョ (*myo*) |
| **`r`** (`リ`) | リャ (*rya*) | リュ (*ryu*) | リョ (*ryo*) |
| **`g`** (`ギ`) | ギャ (*gya*) | ギュ (*gyu*) | ギョ (*gyo*) |
| **`z`** (`ジ`) | ジャ (*ja*) | ジュ (*ju*) | ジョ (*jo*) |
| **`b`** (`ビ`) | ビャ (*bya*) | ビュ (*byu*) | ビョ (*byo*) |
| **`p`** (`ピ`) | ピャ (*pya*) | ピュ (*pyu*) | ピョ (*pyo*) |

Count check: $11\text{ rows} \times 3\text{ columns} = 33$ combinations.

> [!NOTE]
> Look closely at the `s`, `t`, and `z` yōon rows: standard Hepburn drops the `y` in spelling because English already reads `sh`, `ch`, and `j` as palatal consonants. Write **`sha/shu/sho`**, **`cha/chu/cho`**, and **`ja/ju/jo`** (NOT `shya`, `chya`, `jya`). Combined with 46 basic + 25 voiced/semi-voiced + 33 yōon, each script covers **104 standard syllable entries**!

---

## 5. Katakana Loanword Conventions & Extended Combinations

Because Japanese syllables almost always end in a vowel (or `n`), foreign words (*gairaigo*, 外来語) are reshaped to fit Japanese sound rules when written in Katakana.

### 5.1 Core Adaptation Rules

1. **The long vowel mark `ー` (*chōonpu*):** Katakana lengthens **all five** vowels with a single dash—horizontal (`ー`) in horizontal writing, vertical (`｜`) in vertical writing. Never confuse it with a hyphen or the Kanji for one (`一`, which is slightly shorter and horizontal even in vertical text!).
   - `コーヒー` (*kōhī*, coffee), `ケーキ` (*kēki*, cake), `ジュース` (*jūsu*, juice), `ノート` (*nōto*, notebook), `バター` (*batā*, butter).
2. **Trailing vowels on final consonants:** Since Japanese cannot end a word in `p, k, g, s, t, d, l, r, b, m`, a helper vowel is added:
   - Most consonants take **`u`**: `カップ` (*kappu*, cup), `バッグ` (*baggu*, bag), `チーズ` (*chīzu*, cheese), `テーブル` (*tēburu*, table), `ニュース` (*nyūsu*, news).
   - **`t` and `d` take `o`** (because Japanese has no native `tu` or `du` kana!): `ベッド` (*beddo*, bed), `ペット` (*petto*, pet), `チケット` (*chiketto*, ticket), `フライドポテト` (*furaidopoteto*, french fries).
   - **`ch` and `j` take `i`**: `マッチ` (*macchi*, matches), `サンドイッチ` (*sandoicchi*, sandwich).
3. **Breaking consonant clusters:** Every extra consonant in a cluster gets its own vowel:
   - `fried` → `フライド` (*furaido*), `glass` → `グラス` (*gurasu*), `milk` → `ミルク` (*miruku*).
4. **`L` and `R` merge into the `r` row:**
   - `テレビ` (*terebi*, TV), `カメラ` (*kamera*, camera), `ビール` (*bīru*, beer), `マレーシア` (*Marēshia*, Malaysia).
5. **Unstressed final `-er`, `-or`, `-ar` become `-ā` (`アー`):**
   - `シャワー` (*shawā*, shower), `バター` (*batā*, butter), `バーガー` (*bāgā*, burger), `ハンバーガー` (*hanbāgā*, hamburger).
6. **`V` normally becomes `b` row:** `テレビ` (*terebi*, from *television*). Modern loanwords sometimes use `ヴ` (`ヴァ・ヴィ・ヴ・ヴェ・ヴォ`), though `b` spellings remain far more common in everyday life.
7. **Clipped loanwords & non-English origins:**
   - `パソコン` (*pasokon*, PC) = shortened from **pa**sonaru **kon**pyūtā (personal computer).
   - `エアコン` (*eakon*, A.C.) = shortened from **ea** **kon**dishonā (air conditioner).
   - `コンビニ` (*konbini*, convenience store) = shortened from **konbini**ensu sutoa.
   - `ノートパソコン` (*nōtopasokon*, laptop) = *notebook* + *pasokon*.
   - `パン` (*pan*, bread) comes from **Portuguese** *pão*, not English!
   - `ホッチキス` (*hocchikisu*, stapler) comes from the 19th-century **E. H. Hotchkiss** stapler brand.
8. **Interpunct `・` (*nakaguro*):** Multi-word foreign names often use a centered dot instead of a space, e.g., `ニュー・デリー` (also written together as `ニューデリー`).

### 5.2 Extended Katakana Combinations (For Foreign Sounds)

Modern loanwords borrow sounds that do not exist in traditional Japanese by combining a base kana with a **small vowel (`ァィゥェォ`)**:

| Sound Group | Extended Kana | Examples |
| :--- | :--- | :--- |
| **`f` + vowel** | ファ (*fa*), フィ (*fi*), フェ (*fe*), フォ (*fo*) | `ソファ` (*sofa*, sofa), `ファイル` (*fairu*, file) |
| **`ti / di`** | ティ (*ti*), ディ (*di*) | `ミルクティー` (*mirukutī*, milk tea), `パーティー` (*pātī*, party), `ディナー` (*dinā*, dinner) |
| **`tu / du`** | トゥ (*tu*), ドゥ (*du*) | `トゥデイ` (*tudei*, today), `ドゥー` (*dū*, do) |
| **`w` + vowel** | ウィ (*wi*), ウェ (*we*), ウォ (*wo*) | `ウィンドウ` (*windō*, window), `ウェブ` (*webu*, web), `ウォーター` (*wōtā*, water) |
| **`sh / j / ch` + `e`** | シェ (*she*), ジェ (*je*), チェ (*che*) | `シェイク` (*sheiku*, shake), `ジェット` (*jetto*, jet), `チェック` (*chekku*, check) |
| **`ts` + vowel** | ツァ (*tsa*), ツィ (*tsi*), ツェ (*tse*), ツォ (*tso*) | `モーツァルト` (*Mōtsaruto*, Mozart) |
| **`v` + vowel** | ヴァ (*va*), ヴィ (*vi*), ヴ (*vu*), ヴェ (*ve*), ヴォ (*vo*) | `ヴァイオリン` (*vaiorin*, violin — also `バイオリン`) |

---

## 6. Visually Confusing Character Pairs (High-Yield Exam Traps!)

### 6.1 Hiragana Look-Alikes

| Confusing Group | Key Visual Difference | Memory Hook |
| :--- | :--- | :--- |
| **`ぬ` (*nu*) vs `め` (*me*)** | `ぬ` ends with a small **loop**; `め` has **no loop** (clean sweep). | **`ぬ`** has a curly **noo**dle loop at the tail; **`め`** looks like an open **e**ye (*me* = eye in Japanese!). |
| **`ね` (*ne*) vs `れ` (*re*) vs `わ` (*wa*)** | All three share a vertical left bar + curving right stroke. `ね` ends in a **loop**; `れ` kicks **outward to the right**; `わ` curves smoothly **inward/downward**. | **`ね`** (*ne*): curly cat tail (*neko* = cat). **`れ`** (*re*): kicking leg **re**aching out. **`わ`** (*wa*): gentle round **wa**ve/belly. |
| **`る` (*ru*) vs `ろ` (*ro*)** | `る` finishes with a closed **loop**; `ろ` stays **open**. | **`る`** (*ru*) holds a **ru**by (loop) in its pocket; **`ろ`** (*ro*) is an open **ro**ad. |
| **`さ` (*sa*) vs `き` (*ki*) vs `ち` (*chi*)** | `さ` has **1** horizontal bar; `き` has **2** horizontal bars; `ち` curves to the **right** (mirror image of `さ`, looking like the digit `5`). | **`さ`** curves left; **`ち`** curves right like a `5` ("chi-five"). |
| **`は` (*ha*) vs `ほ` (*ho*) vs `ま` (*ma*)** | `は` has **1** top bar + left vertical bar; `ほ` has **2** top bars (not sticking above the top!) + left vertical bar; `ま` has **2** horizontal bars crossed in the middle (no left bar). | **`ほ`** wears a flat **h**at over `は`. |
| **`あ` (*a*) vs `お` (*o*)** | `あ` has a curved cross + clean oval on the right (**no extra dot**); `お` has a sharp right-angle loop + a **floating dot** on the top-right. | **`お`** has a floating **o**rb (dot) beside it. |
| **`い` (*i*) vs `こ` (*ko*) vs `り` (*ri*)** | `い` = two vertical strokes, left longer with hook; `こ` = two **horizontal** strokes; `り` = two vertical strokes, **right** much longer sweeping left. | Rotate `い` 90° and it resembles `こ`. |
| **`う` (*u*) vs `つ` (*tsu*) vs `ら` (*ra*)** | `う` has a floating tick above a tall hook; `つ` is a single wide curve; `ら` has a floating tick above a sharp corner curving back down. | `う` is narrower than `つ`; `ら` drops straight down before curving. |
| **`し` (*shi*) vs `ん` (*n*)** | `し` sweeps smoothly upward like a fishhook; `ん` dips down, bounces up into a hump, and rises. | `し` = smooth **s**mile curve; `ん` = lowercase cursive **`n`/`h`**. |

### 6.2 Katakana Look-Alikes (The #1 Reading Exam Trap!)

The single most important visual skill in Module 1 is distinguishing **`シ` (*shi*) vs `ツ` (*tsu*)** and **`ソ` (*so*) vs `ン` (*n*)**.

**The Stroke-Direction Golden Rule:**

| Pair | Character | Where Are the Short Dashes? | Direction of the Long Stroke | Hiragana Twin Match |
| :--- | :---: | :--- | :--- | :--- |
| **`shi` vs `tsu`** | **`シ` (*shi*)** | **2 dashes stacked vertically on the LEFT** (more horizontal angle) | Starts at **bottom-left**, sweeps **UP-right** (↗) | Matches **`し`**: finishes moving **upward to the right** |
| **`shi` vs `tsu`** | **`ツ` (*tsu*)** | **2 dashes side-by-side along the TOP** (more vertical angle) | Starts at **top-right**, sweeps **DOWN-left** (↙) | Matches **`つ`**: drops **downward to the left** |
| **`n` vs `so`** | **`ン` (*n*)** | **1 dash on the LEFT** (more horizontal angle) | Starts at **bottom-left**, sweeps **UP-right** (↗) | Same motion as **`シ`** (think: **S**hi & **N** sweep upward!) |
| **`n` vs `so`** | **`ソ` (*so*)** | **1 dash along the TOP-left** (more vertical angle) | Starts at **top-right**, sweeps **DOWN-left** (↙) | Same motion as **`ツ`** (think: **T**su & **S**o drop downward!) |

Other frequently confused Katakana sets:

| Confusing Group | Key Visual Distinction |
| :--- | :--- |
| **`ク` (*ku*) vs `ケ` (*ke*) vs `タ` (*ta*)** | `ク` has 2 strokes (open corner, no cross); `ケ` has 3 strokes (top horizontal sticks left, right vertical crosses middle); `タ` has 3 strokes with a **closed cross tick** inside the top angle. |
| **`ヌ` (*nu*) vs `ス` (*su*) vs `フ` (*fu*) vs `ワ` (*wa*)** | `フ` = simple 1-stroke hook; `ワ` = adds a short vertical left wall; `ス` = leg kicks right off the bottom half; `ヌ` = second stroke **crosses right through** the middle like an X. |
| **`ウ` (*u*) vs `ワ` (*wa*) vs `フ` (*fu*)** | `ウ` is literally `ワ` with an extra short vertical tick on top. |
| **`ア` (*a*) vs `マ` (*ma*)** | `ア` has a top horizontal angle + curving down-left leg; `マ` has a top horizontal angle + short inward diagonal tick on the bottom (no curved stem!). |
| **`コ` (*ko*) vs `ユ` (*yu*) vs `ヨ` (*yo*) vs `エ` (*e*)** | `コ` = 2 strokes (open left side); `ヨ` = 3 strokes (middle bar, open left); `ユ` = 2 strokes (bottom bar extends past the right corner); `エ` = I-beam shape (vertical stem in the center). |
| **`ナ` (*na*) vs `メ` (*me*) vs `ノ` (*no*)** | `ノ` = 1 sweeping diagonal; `メ` = X-cross of two diagonals; `ナ` = horizontal bar + curving vertical stroke. |
| **`チ` (*chi*) vs `テ` (*te*)** | `チ` has a **slanted** top stroke + horizontal bar + curved bottom; `テ` has **two flat horizontal** bars + vertical curved leg. |
| **`カ` (*ka*) vs `ヤ` (*ya*)** | `カ` = horizontal-hook angle + diagonal left leg; `ヤ` = tilted crossbar + straight slanted stem (no hook). |

### 6.3 Printed Fonts vs Handwriting

Do not be surprised when a textbook or PDF font looks slightly different from handwritten examples! Serif (*minchō* / *kyōkashotai*) fonts sometimes connect strokes that you should **leave separate** when writing by hand:

- **`き` (*ki*) and `さ` (*sa*):** Printed fonts often connect the slanted vertical stem smoothly into the bottom curve; by hand, lift the pen and draw the bottom curve as a separate stroke (making `き` 4 strokes and `さ` 3 strokes).
- **`り` (*ri*):** Printed fonts often join the two halves into one loop; by hand, draw 2 separate vertical strokes.
- **`そ` (*so*):** Most beginners write the standard **1-stroke** zigzag `そ` (top angle + curved bottom), though some textbooks show a 2-stroke top bar plus curve.
- **`ふ` (*fu*):** Printed fonts sometimes fuse the top dot with the central hook; by hand, draw 4 clearly separated strokes.

---

## 7. Writing Direction & General Stroke-Order Rules

### 7.1 Horizontal vs Vertical Writing

| Feature | **Yokogaki (横書き — Horizontal)** | **Tategaki (縦書き — Vertical)** |
| :--- | :--- | :--- |
| Reading direction | Left → Right, rows Top → Bottom | Top → Bottom, columns **Right → Left** |
| Where used | Textbooks, websites, emails, business documents, math/science | Novels, manga, newspapers, traditional letters, certificates |
| Full stop (`。`) & comma (`、`) | Placed in the **bottom-left** of their character box | Placed in the **top-right** of their character box |
| Long vowel mark `ー` | Horizontal (`コーヒー`) | Vertical (`｜`) |
| Small kana (`ゃ, ゅ, ょ, っ`) | Shifted to the **bottom-left** quadrant | Shifted to the **top-right** quadrant |

### 7.2 Six Universal Stroke-Order Rules (Kana & Kanji)

Learning clean stroke order now makes your handwriting balanced and prepares you directly for Kanji:

1. **Top to bottom** (e.g., `い` left-to-right, `エ` top bar → center stem → bottom bar).
2. **Left to right** (e.g., `か` left curve → vertical hook → right tick; `川` left → middle → right).
3. **Horizontal before vertical** when strokes cross (e.g., `お`, `せ`, `ナ`).
4. **Main body/vertical stroke before small flanking dots** (with key exceptions like `あ`, `ま`, `き` where horizontals come first; check each kana chart!).
5. **Stroke endings matter:** Japanese distinguishes three finishes:
   - ***Tome* (止め — clean stop):** Pause firmly before lifting the pen (e.g., bottom of `エ`, corners of `コ`).
   - ***Hane* (跳ね — flick/hook):** Flick upward sharply into the direction of the next stroke (e.g., inside `か`, `け`, `ほ`).
   - ***Harai* (払い — tapered sweep):** Glide off smoothly so the line fades to a point (e.g., legs of `ノ`, `シ`, `る`, `の`).
6. **Keep every character inside an imaginary square grid:** Normal kana fill roughly 80–90% of the square; small kana (`ゃ, ゅ, ょ, っ, ァ, ィ, ゥ, ェ, ォ`) fill roughly 50–60% in one corner.

---

## 8. Worked Decoding Examples & Curated Class PDF Practice Bank

### 8.1 Step-by-Step Decoding Examples

**Example 1 — Hiragana with yōon and long vowel:** `びょういん`
1. Break into morae (watch for small `ょ`!): `びょ` ・ `う` ・ `い` ・ `ん` (4 morae).
2. Identify each unit: `び` (*bi*) + small `ょ` (*yo*) = **`byo`** (dakuten + yōon); `う` lengthens the `o` → **`byō`**; `い` = **`i`**; `ん` = **`n`**.
3. Result: **`byōin`** (also written `byouin` in class handouts) = **hospital**. (Compare `びよういん` with full-size `よ`: `bi-yō-i-n`, 5 morae = **beauty salon**!)

**Example 2 — Hiragana with sokuon (small `っ`) and long vowel:** `がっこう`
1. Break into morae: `が` ・ `っ` ・ `こ` ・ `う` (4 morae).
2. Identify each unit: `が` (*ga*, dakuten on `か`); small `っ` doubles the **following** consonant (`k`) and holds for 1 silent beat; `こ` + `う` = **`kō`** (long `o`).
3. Result: **`gakkō`** (`gakkou`) = **school**.

**Example 3 — Katakana with extended combination `ティ` and `ー`:** `ミルクティー`
1. Break into morae: `ミ` ・ `ル` ・ `ク` ・ `ティ` ・ `ー` (5 morae).
2. Identify each unit: `ミ` = *mi*, `ル` = *ru*, `ク` = *ku*, `テ` + small `ィ` = **`ti`**, `ー` lengthens `i` → **`tī`**.
3. Result: **`mirukutī`** (`mirukutii`) = **milk tea**.

**Example 4 — Katakana with `シ/ツ/ン/ソ` traps:** `サンドイッチ`
1. Break into morae: `サ` ・ `ン` ・ `ド` ・ `イ` ・ `ッ` ・ `チ` (6 morae).
2. Check the traps carefully: **`ン`** has 1 short left dash + upward-sweeping stroke (*n*, NOT `ソ` *so*!). **`ッ`** is small *tsu* (doubles following `ch` → written `cch` in Hepburn!). **`チ`** has a slanted top stroke (*chi*, NOT `テ` *te*!).
3. Result: **`sandoicchi`** = **sandwich**.

### 8.2 Curated Practice Words from the Class PDFs

**Set A — Hiragana Words (Native & Japanese Food Items from Class Handouts):**

| Hiragana | Romaji | English Meaning | Script Feature Highlighted |
| :--- | :--- | :--- | :--- |
| がっこう | *gakkō* (*gakkou*) | school | Dakuten (`が`), sokuon (`っ`), long `o` (`こう`) |
| ざっし | *zasshi* | magazine | Dakuten (`ざ`), sokuon (`っ`), irregular `し` |
| にっぽん | *nippon* | Japan | Sokuon (`っ`), handakuten (`ぽ`), syllabic `ん` |
| おっと | *otto* | husband | Sokuon (`っ`) before `と` |
| かいしゃいん | *kaishain* | company employee | Yōon (`しゃ`), syllabic `ん` |
| たんじょうび | *tanjōbi* (*tanjoubi*) | birthday | Syllabic `ん`, dakuten + yōon (`じょ`), long `o` |
| ちゅうごく | *Chūgoku* (*Chuugoku*) | China | Yōon (`ちゅ`), long `u`, dakuten (`ぐ`) |
| おちゃ | *ocha* | green tea | Yōon (`ちゃ`) |
| こうちゃ | *kōcha* (*koucha*) | black tea | Long `o` (`こう`), yōon (`ちゃ`) |
| でんしゃ | *densha* | train | Dakuten (`で`), syllabic `ん`, yōon (`しゃ`) |
| さしみ | *sashimi* | sliced raw fish | Pure gojūon (`し`) |
| おにぎり | *onigiri* | rice ball | Dakuten (`ぎ`), `r`-row (`り`) |
| うどん | *udon* | udon noodles | Dakuten (`ど`), syllabic `ん` |
| やきそば | *yakisoba* | pan-fried noodles | Dakuten (`ば`) |
| たこやき | *takoyaki* | octopus balls | Pure gojūon |
| なっとう | *nattō* (*nattou*) | fermented soybeans | Sokuon (`っ`), long `o` (`とう`) |
| みそしる | *misoshiru* | miso soup | Irregular `し`, `r`-row (`る`) |
| てんぷら | *tenpura* (*tempura*) | tempura | Syllabic `ん` (sounds like `m` before `p`), handakuten (`ぷ`) |
| とうふ | *tōfu* (*toufu*) | tofu | Long `o` (`とう`), irregular `ふ` |
| ふうせん | *fūsen* (*fuusen*) | balloon | Bilabial `ふ`, long `u`, syllabic `ん` |

**Set B — Katakana Words (All 16 Everyday Words + Selected Loanwords from Class Handouts):**

| Katakana | Romaji | English Meaning | Loanword / Script Feature |
| :--- | :--- | :--- | :--- |
| テレビ | *terebi* | TV | `v → b` (`ビ`), `l → r` (`レ`) |
| カメラ | *kamera* | camera | `r`-row (`ラ`) |
| トイレ | *toire* | toilet | Final `t → ト`, `l → r` (`レ`) |
| ソファ | *sofa* | sofa | Watch `ソ` (*so* vs `ン`!), extended `ファ` |
| ベッド | *beddo* | bed | Sokuon (`ッ`), final `d → ド` |
| シャツ | *shatsu* | shirt | Yōon (`シャ`), `ツ` (*tsu* vs `シ`!) |
| コーヒー | *kōhī* (*koohii*) | coffee | Long vowels `ー` twice |
| ミルクティー | *mirukutī* (*mirukutii*) | milk tea | `l → r`, extended `ティ` + `ー` |
| ジュース | *jūsu* (*juusu*) | juice | Dakuten yōon (`ジュ`) + `ー` |
| エアコン | *eakon* | A.C. (air conditioner) | Clipped compound, syllabic `ン` |
| シャワー | *shawā* (*shawaa*) | shower | Yōon (`シャ`), final `-er → アー` |
| テーブル | *tēburu* (*teeburu*) | table | Long `e` (`テー`), `bl → ブル` |
| ノート | *nōto* (*nooto*) | notebook | Clipped loanword, long `o` |
| ペン | *pen* | pen | Handakuten (`ペ`), syllabic `ン` |
| パソコン | *pasokon* | PC (personal computer) | Clipped compound (`pa-so-kon`) |
| ノートパソコン | *nōtopasokon* | laptop | Compound of two loanwords |
| ホッチキス | *hocchikisu* | stapler | Sokuon before `チ` (`cch`), brand origin |
| カップ | *kappu* | cup | Sokuon (`ッ`) + handakuten (`プ`) |
| バッグ | *baggu* | bag | Sokuon (`ッ`) + dakuten (`グ`) |
| ペット | *petto* | pet | Handakuten (`ペ`), sokuon (`ッ`) |
| インターネット | *intānetto* | internet | `ン`, `ー`, `ッ` all in one word |
| チケット | *chiketto* | ticket | `チ` (*chi*), `ッ`, final `t → ト` |
| パケット | *paketto* | packet | Handakuten (`パ`), `ッ`, `ト` |
| ニュース | *nyūsu* | news | Yōon (`ニュ`) + `ー` (class sheet writes *nuusu* loosely) |
| ニューデリー | *Nyū Derī* | New Delhi | Yōon (`ニュ`), long vowels `ー` |
| チャンス | *chansu* | chance | Yōon (`チャ`), watch `ン` vs `ソ` |
| キャリア | *kyaria* | career | Yōon (`キャ`), `r`-row (`リ`) |
| ギター | *gitā* (*gitaa*) | guitar | Dakuten (`ギ`), final `-ar → アー` |
| マレーシア | *Marēshia* | Malaysia | Long `e`, `シ` (*shi*) |
| ビール | *bīru* (*biiru*) | beer | Long `i`, `r → ル` |
| ネパール | *Nepāru* (*Nepaaru*) | Nepal | Handakuten (`パ`), long `a` |
| ピザ | *piza* | pizza | Handakuten (`ピ`), dakuten (`ザ`) |
| ドーサ | *dōsa* (*doosa*) | dosa | Indian loanword, long `o` (`ドー`) |
| パン | *pan* | bread | Portuguese *pão*, handakuten (`パ`) |
| カレー | *karē* (*karee*) | curry | Long `e` (`レー`) |
| ラーメン | *rāmen* (*raamen*) | ramen | Long `a` (`ラー`), syllabic `ン` |
| ハンバーガー | *hanbāgā* | hamburger | `ン` (`m`-like before `b`), double `ー` |
| チーズバーガー | *chīzubāgā* | cheeseburger | `チ`, `ー`, `ズ`, `バ`, `ー`, `ガ`, `ー` |
| フライドポテト | *furaidopoteto* | french fries | Cluster split (`f-r-i-e-d → フライド`) |

---

## 9. Common Mistakes & Misconceptions

1. **Swapping `シ / ツ` and `ソ / ン`:** Students who only look at "number of dots + curved stroke" constantly misread `シャツ` (*shatsu*) as `ツャシ` or `ソファ` (*sofa*) as `ンファ`. **Fix:** Always check the **starting point and direction** of the long stroke (up-right ↗ = `シ`/`ン`; down-left ↙ = `ツ`/`ソ`).
2. **Writing `ゃ, ゅ, ょ, っ` full-size:** In English, letter size rarely changes a word's meaning (except case). In Japanese, size changes **both pronunciation and meaning**: `びょういん` (hospital) ≠ `びよういん` (beauty salon). **Fix:** Force small kana into one corner at ~50–60% height.
3. **Writing `shya`, `chya`, `jya` or `si`, `ti`, `tu`, `hu` on exams expecting Hepburn:** Unless an exam explicitly accepts Kunrei-shiki, stick consistently to Modified Hepburn (`sha`, `cha`, `ja`, `shi`, `chi`, `tsu`, `fu`).
4. **Assuming `ー` is a hyphen or Kanji `一`:** A Katakana `ー` doubles the **preceding vowel** for a full extra beat; dropping it changes the word completely (e.g., `ビル` *biru* = building vs `ビール` *bīru* = beer!).
5. **Pronouncing `ら・り・る・れ・ろ` like English `r` or `ふ` like English `f`:** English `r` curls the tongue backward and English `f` bites the lower lip. In Japanese, tap the tongue ridge lightly once for `r`, and gently blow between both lips for `ふ`.
6. **Trying to trace printed font ligatures in `き`, `さ`, `り`:** Printed *minchō* fonts join strokes artificially because of historical brush aesthetics. Follow standard separated handwritten strokes (`き` = 4 strokes, `さ` = 3 strokes, `り` = 2 strokes).

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] Recall all 46 Hiragana and 46 Katakana characters in `a-i-u-e-o` row order without gaps.
- [ ] Mark `し/ち/つ/ふ/を/ん` and `シ/チ/ツ/フ/ヲ/ン` with exact Hepburn spellings.
- [ ] Reproduce all 25 dakuten/handakuten pairs (`g, z, d, b, p`) and know the `じ/ぢ` and `ず/づ` rule.
- [ ] Reproduce all 33 yōon combinations (`kya` through `pyo`) and size small `ゃ/ゅ/ょ` correctly.
- [ ] Tell `シ/ツ`, `ソ/ン`, `ぬ/め`, `ね/れ/わ`, `る/ろ`, `さ/ち`, and `ク/ケ/タ` apart on sight.
- [ ] Apply Katakana loanword rules (`ー`, `t/d → ト/ド`, `l/r → ラ行`, extended `ファ/ティ/ディ`).
- [ ] Know horizontal (*yokogaki*) vs vertical (*tategaki*) reading direction and punctuation placement.

### Likely Exam Questions & Short Answers

1. **Q: Why does the *gojūon* chart ("fifty sounds") only have 46 basic characters in modern Japanese?**
   **A:** Five historical slots (`yi, ye, wi, wu, we`) are absent in modern standard Japanese (with obsolete `ゐ/ゑ` dropped in 1946), leaving 45 CV/V syllables, plus the standalone syllabic nasal `ん`/`ン` gives 46.
2. **Q: What is the difference between *dakuten* (`゛`) and *handakuten* (`゜`)?**
   **A:** *Dakuten* voices the `k, s, t, h` rows into `g, z, d, b` (20 characters). *Handakuten* applies only to the `h` row to produce the voiceless bilabial stop `p` row (5 characters).
3. **Q: How do you distinguish `シ` from `ツ` and `ン` from `ソ`?**
   **A:** `シ` and `ン` have nearly horizontal short strokes stacked on the left and a long stroke sweeping **upward to the right** (matching Hiragana `し`). `ツ` and `ソ` have nearly vertical short strokes along the top and a long stroke sweeping **downward to the left** (matching Hiragana `つ`).
4. **Q: Compare `びょういん` and `びよういん` in pronunciation, mora count, and meaning.**
   **A:** `びょういん` (*byōin*) uses small `ょ` (yōon), has **4 morae** (`びょ・う・い・ん`), and means *hospital*. `びよういん` (*biyōin*) uses full-size `よ`, has **5 morae** (`び・よ・う・い・ん`), and means *beauty salon*.
5. **Q: Convert the English words *milk tea*, *shirt*, *bed*, and *notebook PC* into Katakana and explain one rule used in each.**
   **A:** `ミルクティー` (*mirukutī*: `l→r` plus extended `ティ` and `ー`); `シャツ` (*shatsu*: yōon `シャ` plus `ツ` — a classic older loanword ending alongside `スーツ` *suit*, even though newer loans usually map final `t` to `ト`); `ベッド` (*beddo*: sokuon `ッ` plus `d→ド`); `ノートパソコン` (*nōtopasokon*: long vowel `ー`, clipped *personal computer*).
6. **Q: Both `お` and `を` are pronounced `o`. When is `を` used?**
   **A:** Almost exclusively as the grammatical direct-object particle (e.g., `パンを たべます`). Ordinary vocabulary words use `お` (e.g., `おちゃ`).
7. **Q: What is *furigana* vs *okurigana*?**
   **A:** *Furigana* are small Hiragana reading guides written above/beside Kanji; *okurigana* are full-size Hiragana suffixes attached after a Kanji stem to express inflection/conjugation (e.g., `べます` in `食べます`).
8. **Q: Why does a Katakana word like `パン` (*pan*, bread) not come from English?**
   **A:** It is an early *gairaigo* loanword borrowed from Portuguese (*pão*) during 16th-century trade, showing that Katakana marks non-native origin generally, not exclusively English.
