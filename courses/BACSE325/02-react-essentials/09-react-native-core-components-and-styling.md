---
title: "React Native: Core Components and Styling"
summary: "Cross-platform mobile development with React Native, its core components, StyleSheet, Flexbox and platform differences."
---

# React Native: Core Components and Styling

## The idea

**React Native** lets you write mobile apps with React. The same ideas (components, JSX, props, state, hooks) apply, but instead of HTML elements you use components that become **real native views** on Android and iOS.

**Definition.** React Native is an open-source framework from Meta for building native applications using React.

**Cross-platform development** means one code base targets several platforms, instead of separate Kotlin (Android) and Swift (iOS) apps.

| Approach | Example | UI drawn by |
| --- | --- | --- |
| Native | Kotlin, Swift | The platform |
| Hybrid (web view) | Ionic with Capacitor | A browser inside the app |
| React Native | | Native views, controlled from JavaScript |
| Flutter | | Its own rendering engine |

| | React (web) | React Native |
| --- | --- | --- |
| Elements | `div`, `p`, `img` | `View`, `Text`, `Image` |
| Styling | CSS | JavaScript style objects |
| Click | `onClick` | `onPress` |
| Output | DOM | Native views |
| Default flex direction | `row` | `column` |

## Architecture

```mermaid
flowchart LR
  JS["Your React code (JavaScript, run by Hermes)"] --> R["React renderer"]
  R -->|"JSI: direct calls to native code"| N["Fabric renderer and Turbo Modules"]
  N --> A["Android views"]
  N --> I["iOS views"]
```

Older versions sent serialised messages over an asynchronous **bridge**. The **New Architecture** (the default since 0.76) replaced it with JSI, Fabric and Turbo Modules.

## Setup

The React Native documentation recommends using a framework, usually **Expo**.

```bash
npx create-expo-app@latest myapp
cd myapp
npx expo start
```

Scan the QR code with the Expo Go app, or press `a` or `i` for an emulator. Building for iOS locally needs macOS. The template's folder layout changes between Expo versions.

## Core components

| Component | Purpose | Web equivalent |
| --- | --- | --- |
| `View` | Container | `div` |
| `Text` | All text **must** be inside it | `p`, `span` |
| `Image` | Pictures | `img` |
| `TextInput` | Text entry | `input` |
| `ScrollView` | Scrollable container; renders all children | scrolling `div` |
| `FlatList` | Long list; renders only what is near the screen | virtualised list |
| `SectionList` | List with section headers | |
| `Button` | Basic native button | `button` |
| `Pressable` | Customisable touch area | |
| `Switch` | On/off toggle | checkbox |
| `ActivityIndicator` | Spinner | |
| `Modal` | Overlay screen | dialog |

Remote images need an explicit size:

```jsx
<Image source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} style={{ width: 50, height: 50 }} />
<Image source={require("./assets/logo.png")} />
```

## Styling

Use `StyleSheet.create` and pass objects to `style`. Names are camelCase.

- Numbers are **density-independent pixels**; there is no `px`.
- Layout is **Flexbox** by default on every `View`.
- There is **no cascade**. Only text styles inherit, and only from a `Text` to nested `Text`.
- Combine styles with an array; later ones win: `style={[styles.row, done && styles.done]}`.
- No CSS selectors, and no `:hover`.

| Flex property | Meaning |
| --- | --- |
| `flex: 1` | Take the available space |
| `flexDirection` | `column` (default) or `row` |
| `justifyContent` | Alignment along the main axis |
| `alignItems` | Alignment along the cross axis |
| `gap` | Space between children |

```mermaid
flowchart TD
  S["View: screen (flex: 1, column)"] --> T["Text: title"]
  S --> IR["View: input row (flexDirection: row)"]
  IR --> TI["TextInput (flex: 1)"]
  IR --> B["Pressable: Add"]
  S --> FL["FlatList: tasks"]
```

## Worked example: a to-do screen

```jsx
// App.js
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  function add() {
    if (!text.trim()) return;
    setTasks((t) => [...t, { id: String(Date.now()), title: text.trim(), done: false }]);
    setText("");
  }

  function toggle(id) {
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>My Tasks</Text>
      <View style={styles.row}>
        <TextInput style={styles.input} value={text} onChangeText={setText} placeholder="New task" />
        <Pressable style={styles.button} onPress={add}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => toggle(item.id)}>
            <Text style={[styles.item, item.done && styles.done]}>{item.title}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text>No tasks yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24, paddingTop: 60, gap: 12 },
  title: { fontSize: 28, fontWeight: "bold" },
  row: { flexDirection: "row", gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: "#999", borderRadius: 6, padding: 8 },
  button: { backgroundColor: "#1565c0", borderRadius: 6, paddingHorizontal: 16, justifyContent: "center" },
  buttonText: { color: "white" },
  item: { fontSize: 18, paddingVertical: 8 },
  done: { textDecorationLine: "line-through", color: "gray" },
});
```

**What appears:** a large "My Tasks" title, a bordered input next to a blue **Add** button, and "No tasks yet". Adding a task shows it in the list; tapping it strikes it through, and tapping again restores it.

Note `onChangeText`, which passes the string directly.

## Platform differences

```jsx
import { Platform } from "react-native";
const pad = Platform.OS === "ios" ? 20 : 8;
const shadow = Platform.select({ ios: { shadowOpacity: 0.2 }, android: { elevation: 4 } });
```

Files such as `Button.ios.js` and `Button.android.js` are picked automatically. Screen navigation is a separate library, commonly **React Navigation** or **Expo Router**.

## Common mistakes

**1. Text outside `Text`.**

```jsx
<View>Hello</View>                 // error: text must be inside <Text>
<View><Text>Hello</Text></View>    // correct
```

**2. HTML elements or `onClick`.** Use core components and `onPress`.

**3. `ScrollView` for thousands of rows.** It renders everything; use `FlatList`.

**4. CSS units.** `width: "200px"` is invalid; write `200` (percentage strings such as `"50%"` work).

**5. Network image with no size** shows nothing.

## Exam notes

Memorise: the core components with web equivalents; `StyleSheet`; Flexbox default `column`; `onPress`; `FlatList` versus `ScrollView`.

**Likely questions**

1. *How does React Native differ from React?* It renders native views instead of DOM elements and uses its own components and style objects.
2. *What is cross-platform development?* Building for multiple operating systems from one code base.
3. *`FlatList` versus `ScrollView`?* `FlatList` renders lazily; `ScrollView` renders all children.
4. *How do you write styles?* `StyleSheet.create` with camelCase properties and unitless numbers.
5. *How do you write platform-specific code?* `Platform.OS`, `Platform.select` or platform file extensions.
