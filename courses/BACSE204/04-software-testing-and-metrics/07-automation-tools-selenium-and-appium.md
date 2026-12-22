---
title: "Test Automation Tools: Selenium and Appium"
summary: "What to automate, Selenium for web browsers, Appium for mobile apps, and sample scripts."
---

# Test Automation Tools: Selenium and Appium

## The idea in plain language

A person clicking through the same screens every release is slow and careless by the tenth time. **Automation** replays the steps and checks results the same way each time.

## What to automate

| Good candidates | Poor candidates |
|---|---|
| Regression and smoke tests | One time checks |
| Repeated data driven cases | Exploratory testing |
| Load and performance | Visual taste and usability |
| Stable features | Screens that change daily |

**Test pyramid**: many fast unit tests, fewer service (API) tests, few slow UI tests.

### Return on automation (assumed numbers)

Writing an automated test takes 120 minutes; running it takes 1 minute; manual run takes 10 minutes. Break even when $120 + 1n < 10n$, so $n > 13.3$: from the 14th run it saves time (ignoring maintenance).

## Selenium (web)

Open source suite for browser automation.

| Part | Role |
|---|---|
| Selenium WebDriver | Code controls the browser through a driver (Chrome, Firefox, Edge, Safari) |
| Selenium IDE | Browser extension that records and plays back |
| Selenium Grid | Runs tests in parallel on many machines and browsers |

Languages: Java, Python, C#, JavaScript, Ruby.

```mermaid
flowchart LR
  T["Test script"] -->|"W3C WebDriver commands"| D["Browser driver"] --> B["Browser"]
  B --> D --> T
```

### Locators

id, name, CSS selector, XPath, link text, class name, tag name. Prefer stable ids.

### Waits

- **Implicit**: applies to every element lookup.
- **Explicit**: wait for a specific condition. Preferred.
- Avoid fixed sleeps.

### Worked example 1: login test

```python
# not runnable: needs a browser, the selenium package and a test site
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
try:
    driver.get("http://localhost:8000/login")
    driver.find_element(By.ID, "username").send_keys("student1")
    driver.find_element(By.ID, "password").send_keys("test-password")
    driver.find_element(By.ID, "submit").click()
    heading = WebDriverWait(driver, 10).until(
        EC.visibility_of_element_located((By.TAG_NAME, "h1")))
    assert heading.text == "Dashboard"
finally:
    driver.quit()
```

**Page Object Model**: put each page's locators and actions in one class, so a UI change is fixed in one place.

```python
# not runnable: needs selenium
from selenium.webdriver.common.by import By

class LoginPage:
    def __init__(self, driver):
        self.driver = driver

    def login(self, user, password):
        self.driver.find_element(By.ID, "username").send_keys(user)
        self.driver.find_element(By.ID, "password").send_keys(password)
        self.driver.find_element(By.ID, "submit").click()
```

## Appium (mobile)

Open source tool for native, hybrid and mobile web apps on Android and iOS, using the WebDriver protocol. A **server** receives commands and a platform **driver** (for example UiAutomator2 for Android, XCUITest for iOS) performs them. In Appium 2 drivers are installed separately.

```mermaid
flowchart LR
  S["Test script"] -->|"WebDriver over HTTP"| A["Appium server"] --> D["Platform driver"] --> M["Device or emulator"]
```

### Worked example 2: Android script

```python
# not runnable: needs an Appium server, a device and the Appium Python client
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy

options = UiAutomator2Options()
options.platform_name = "Android"
options.device_name = "emulator-5554"
options.app = "/path/to/railway.apk"

driver = webdriver.Remote("http://127.0.0.1:4723", options=options)
try:
    driver.find_element(AppiumBy.ACCESSIBILITY_ID, "search_from").send_keys("MAS")
    driver.find_element(AppiumBy.ACCESSIBILITY_ID, "search_to").send_keys("SBC")
    driver.find_element(AppiumBy.ACCESSIBILITY_ID, "search_button").click()
    results = driver.find_elements(AppiumBy.ACCESSIBILITY_ID, "train_row")
    assert len(results) > 0
finally:
    driver.quit()
```

## Selenium versus Appium

| Point | Selenium | Appium |
|---|---|---|
| Target | Web browsers | Mobile apps and mobile web |
| Protocol | WebDriver | WebDriver |
| Locators | By.ID, CSS, XPath | accessibility id, id, XPath |
| Needs | Browser driver | Server plus platform driver and device |

Other tools: JUnit, pytest, TestNG (runners), JMeter (load), Postman (API), Jenkins (CI).

## Data driven testing

Keep the steps once and vary the data.

```python
def fee(amount):
    return 0 if amount >= 500 else 40

cases = [(499, 40), (500, 0), (501, 0)]
for amount, expected in cases:
    print(amount, "PASS" if fee(amount) == expected else "FAIL")
```

Output:

```text
499 PASS
500 PASS
501 PASS
```

pytest offers the same idea through `parametrize`.

## Where automation runs

```mermaid
flowchart LR
  C["Commit"] --> U["Unit tests"] --> A["API tests"] --> S["Selenium and Appium suites"] --> D["Deploy to staging"]
```

Fast tests run first so that failures are reported early.

## Limits of automated tests

They check only what was asserted. A page can pass every script and still look broken, so keep some exploratory testing.

## Common mistakes

- Recording scripts and never maintaining them.
- Fixed sleeps that make tests slow and flaky.
- Fragile XPath based on page layout.
- Automating everything including unstable screens.

## Exam notes

**Memorise**

- [ ] Selenium WebDriver, IDE, Grid
- [ ] Appium: server and drivers
- [ ] Explicit waits, page object model

**Likely questions**

1. **What is Selenium Grid for?**
   Parallel testing across browsers and machines.
2. **Can Selenium test native mobile apps?**
   Not natively; Appium does, using the WebDriver protocol.
3. **What is a flaky test?**
   One that passes and fails without a code change, often from timing.
4. **Which tests should be automated first?**
   Stable, repeated ones such as smoke and regression tests.
