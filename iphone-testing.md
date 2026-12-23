# How does a coding agent test an app on a real iPhone?

Rent a Glasshand iPhone and connect your agent to it. Your agent sends the build to the phone, usually through TestFlight, then sees the real screen and taps through the app like a person would. Glasshand supplies the iPhone and the connection to it. The testing is done by your agent or your own testing product, working through the screen. The phone is a dedicated iPhone SE on the latest iOS and costs $60 a month.

Run your testing product on real iPhones.

Glasshand supplies the iPhones, one or a fleet. Your product or agent installs each build and taps through every screen.

## What a simulator misses

A real iPhone catches the things that only break on real hardware.

| | Simulator | Glasshand iPhone |
|---|---|---|
| Layout and logic | Yes | Yes |
| Apps from the App Store (A bank, an authenticator, anything from the App Store.) | No | Yes |
| Text codes (Install a US eSIM and the code arrives on the iPhone.) | No | Yes, with an eSIM |
| Real device speed (How the app runs on the phone itself, not on a fast computer.) | No | Yes |

An example run. Your agent or your product runs the tests. Glasshand supplies the iPhone.
- install MyApp 1.4 by TestFlight **installed**
- run Sign up with a text code **pass**
- run Checkout, hand-off to bank app **pass**
- run Open from a cold start **pass**
- run Restore purchase **fail**
- note Button was off screen **reported**

## What a run looks like

Your product decides what to test. The iPhone is where it happens: every step is a tap on a real screen, and every result is what a real user would see.

**Need to build too?** A Glasshand Mac mini runs Xcode for $90 a month. [About the Mac mini](https://glasshand.com/mac-mini)

**Running tests at scale?** Tell us how many iPhones you need and how many runs happen at once. We plan stock, setup and terms with you.[Book a Demo](https://glasshand.com/demo)

## Good to know

**What Glasshand provides.** The real device and the connection to it. Your agents, or the product you build on top, do the work. Rent one device or many.
- It is one iPhone model, not a rack of different ones.
- Tests work by screen, taps and typing. Appium and XCUITest do not run through the API.
- The camera will not show anything useful.
- Direct typing covers standard US keyboard characters. On the iPhone, other languages work by tapping the on-screen keyboard.

## How does my coding agent test an app on a real iPhone?

### Which agents and tools can drive the iPhone?

Any agent that can make web requests, including Claude Code, Codex, Cursor, OpenClaw and Hermes.

### Can an AI agent test on a real iPhone instead of a simulator?

Yes. It sees the real screen and taps through your app.

### How does my build get onto the iPhone?

The same way it would reach a remote teammate's phone. TestFlight is usually the easiest.

### Which iOS version does it run?

The latest. You choose when to update.

### Can I watch a test run?

Yes. Open the iPhone in your dashboard and watch live.

Last checked December 22, 2026. Source: https://glasshand.com/iphone-testing
