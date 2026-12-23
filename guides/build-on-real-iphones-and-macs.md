# How do I add real iPhones and Macs to my AI agent product?

Rent a device for each agent that works at the same time, then control them all through one API: take a screenshot, send a tap, look again. Your product brings the agent. Glasshand brings the real iPhone or Mac.

## What can a product do with real iPhones and Macs?

### Test what it builds

Coding tools can open a build on a real iPhone and fix what fails.

### Build Apple apps

Agents can use Xcode on a Mac of their own.

### Use phone-only apps

Assistants can reach apps with no website or API.

### Receive sign-in codes

iMessage, texts and codes work on an iPhone with its own eSIM.

## How does the API work?

| Your product wants to | Request |
|---|---|
| Check stock and prices | GET /catalog |
| Rent a device | POST /rentals/checkout |
| List every device it can use | GET /rentals |
| See the screen | GET /rentals/{id}/screenshot |
| Tap, swipe or type | POST /rentals/{id}/input |
| Let someone else take over | POST /rentals/{id}/control/release |

iPhones and Macs use the same requests, and there is nothing to install. The [docs](https://glasshand.com/docs) have copyable examples and a live picture option.

## How do I run many devices at once?

- **One device per running agent.** One agent controls a device at a time, so parallel work needs more devices.
- **One queue in your product.** Give each task to a free device and wait when all are busy.
- **One account or team.** A single approval lets your agent see every device in the account. You choose which team devices to add.
- **More when you grow.** Each device is its own monthly subscription, so you can add them one at a time.

**Need a fleet?** Tell us how many and when, and we will plan it with you. [Book a demo](https://glasshand.com/demo).

## What still needs a person?

| Step | Who does it |
|---|---|
| Approve the agent | A person, once for each named agent |
| Pay for a new device | A person, in the browser |
| Everything on the device | Your agent |
| Take over when it is stuck | Anyone you share the device with |

## What should my product handle?

- **Devices that are out of stock.** The account joins a waitlist and pays nothing.
- **Lost replies.** Look at the screen before repeating a tap, because it may have landed.
- **A person taking control.** Pause until they hand it back.
- **Cleanup between tasks.** A device keeps its apps and sign-ins until the rental ends. Sign out and clear data yourself in between.
- **Downtime.** No single device is guaranteed, so keep more than one for important work.

## Can my customers use the devices?

Your product can use Glasshand devices to do its own work. The standard [terms](https://glasshand.com/terms) do not allow reselling access to them. If your customers would control devices themselves, or each need their own, talk to us first so we can agree how it works.

**Building this into a product?** Bring your use case and a rough number of devices. [Book a demo](https://glasshand.com/demo).

## Questions

### Which agents and languages can I use?

Any that can make web requests. There is no library to install.

### How much do ten devices cost?

Ten iPhones are $600 a month and ten Mac minis are $900 a month, plus tax. For larger orders, contact us for a price.

### Are these simulators or virtual machines?

No. Each one is a physical iPhone SE or Mac mini that no other customer uses while you rent it.

### Can people on my team watch the agents work?

Yes. Up to eight people can watch a device, and one can take over.

### What internet connection do the devices use?

A data center connection. To websites and apps it looks more like a data center than a home.

[More questions in the FAQ](https://glasshand.com/faq)



Last checked December 22, 2026. Source: https://glasshand.com/guides/build-on-real-iphones-and-macs
