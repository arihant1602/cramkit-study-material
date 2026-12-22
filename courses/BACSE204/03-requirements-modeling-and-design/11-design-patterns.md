---
title: "Design Patterns"
summary: "Creational, structural and behavioural patterns with runnable Python examples."
---

# Design Patterns

## The idea in plain language

A **design pattern** is a named, reusable solution to a problem that keeps appearing. It is not code to copy but a shape to adapt. Patterns give a shared vocabulary.

A pattern is described by: **name, problem, solution, consequences**.

## Categories (Gang of Four, 23 patterns)

| Category | Concern | Patterns |
|---|---|---|
| Creational (5) | How objects are made | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| Structural (7) | How they are composed | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
| Behavioural (11) | How they interact | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

## Creational

| Pattern | Problem it solves |
|---|---|
| Singleton | Exactly one instance, one access point |
| Factory | Create objects without naming the concrete class |
| Builder | Build a complex object step by step |

```python
class Config:                                   # Singleton
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

class Email:
    def send(self, msg): return f"email: {msg}"

class Sms:
    def send(self, msg): return f"sms: {msg}"

def channel_factory(kind):                      # Factory
    return {"email": Email, "sms": Sms}[kind]()

class Builder:                                  # Builder
    def __init__(self): self.parts = []
    def add(self, part):
        self.parts.append(part)
        return self
    def build(self): return " + ".join(self.parts)

print("same object:", Config() is Config())
print(channel_factory("sms").send("booked"))
print(Builder().add("5 easy").add("3 hard").add("shuffle").build())
```

Output:

```text
same object: True
sms: booked
5 easy + 3 hard + shuffle
```

```mermaid
flowchart LR
  C["Client"] -->|"asks"| F["channel_factory"]
  F --> E["Email"]
  F --> S["Sms"]
```

**Singleton warning:** it is global state in disguise. It makes testing harder and adds coupling. Use sparingly.

## Structural

| Pattern | Problem |
|---|---|
| Adapter | Make an incompatible interface usable |
| Decorator | Add behaviour to an object without changing its class |
| Facade | One simple interface over a complex subsystem |
| Proxy | Stand in that controls access |
| Composite | Treat single items and groups alike |

```python
class OldGateway:                               # third party, wrong interface
    def make_payment(self, paise): return f"paid {paise} paise"

class GatewayAdapter:                           # Adapter
    def __init__(self, old): self.old = old
    def pay(self, rupees): return self.old.make_payment(int(rupees * 100))

class Pizza:
    def cost(self): return 200

class Cheese:                                   # Decorator
    def __init__(self, item): self.item = item
    def cost(self): return self.item.cost() + 60

class Facade:                                   # Facade
    def __init__(self, gateway): self.gateway = gateway
    def order(self, item):
        return [f"price {item.cost()}", self.gateway.pay(item.cost()), "ticket sent"]

gw = GatewayAdapter(OldGateway())
for line in Facade(gw).order(Cheese(Cheese(Pizza()))):
    print(line)
```

Output:

```text
price 320
paid 32000 paise
ticket sent
```

Check: a pizza of 200 plus two cheese decorators of 60 gives $200 + 60 + 60 = 320$ rupees, which the adapter turns into 32000 paise.

## Behavioural

| Pattern | Problem |
|---|---|
| Observer | Many objects must react when one changes |
| Strategy | Swap algorithms at run time |
| State | Behaviour changes with internal state |
| Command | Represent an action as an object (undo, queue) |
| Template Method | Fixed skeleton, variable steps |

```python
class Order:                                    # Observer (the subject)
    def __init__(self):
        self.observers = []
    def attach(self, fn):
        self.observers.append(fn)
    def set_status(self, status):
        for fn in self.observers:
            fn(status)

def flat(total): return 40                      # Strategy: interchangeable fee rules
def free_over_500(total): return 0 if total >= 500 else 40

def bill(total, fee_rule):
    return total + fee_rule(total)

order = Order()
order.attach(lambda s: print("customer app shows", s))
order.attach(lambda s: print("restaurant screen shows", s))
order.set_status("OUT FOR DELIVERY")
print(bill(600, flat), bill(600, free_over_500), bill(300, free_over_500))
```

Output:

```text
customer app shows OUT FOR DELIVERY
restaurant screen shows OUT FOR DELIVERY
640 600 340
```

```mermaid
sequenceDiagram
  participant O as Order
  participant C as CustomerApp
  participant R as RestaurantScreen
  O->>C: notify(status)
  O->>R: notify(status)
```

## Choosing a pattern

| Symptom | Pattern |
|---|---|
| `if type == ...` creating objects everywhere | Factory |
| Third party API does not fit | Adapter |
| Long constructor with many options | Builder |
| Screens must update on change | Observer |
| Many `if` branches picking algorithms | Strategy |

## Worked example: applying to the food delivery app

- Notification by email, SMS or push: **Factory** plus **Strategy**.
- Payment gateways with different APIs: **Adapter**.
- Order status updates to three screens: **Observer**.
- Order lifecycle rules: **State**.

## The State pattern

Behaviour that depends on status is often written as long `if` chains. State moves each state's rules into its own class.

```python
class Placed:
    def next(self): return Paid()

class Paid:
    def next(self): return Delivered()

class Delivered:
    def next(self): return self          # final state

order = Placed()
for _ in range(3):
    print(type(order).__name__, "->", type(order.next()).__name__)
    order = order.next()
```

Output:

```text
Placed -> Paid
Paid -> Delivered
Delivered -> Delivered
```

## Anti patterns

An **anti pattern** is a common "solution" that causes harm: a god class that does everything, copy and paste code, or a golden hammer (one tool for every problem).

## Common mistakes

- Using patterns where a plain function is enough.
- Confusing Adapter (changes interface) with Decorator (keeps interface, adds behaviour).
- Confusing Strategy (client chooses the algorithm) with State (object changes itself).
- Listing patterns under the wrong category.

## Exam notes

**Memorise**

- [ ] Three categories with two or three examples each
- [ ] One problem and solution per common pattern

**Likely questions**

1. **Which pattern ensures a single instance?**
   Singleton.
2. **Adapter versus Facade?**
   Adapter converts one interface to another; Facade gives a simpler interface to many.
3. **Which pattern for event subscription?**
   Observer.
4. **What are the parts of a pattern description?**
   Name, problem, solution, consequences.
