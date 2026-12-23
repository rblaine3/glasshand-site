# How do I build and publish an iPhone app without a Mac?

You need a Mac to build the app, but you do not have to own it. Write code on any computer, build on a rented Mac with Xcode, such as a Glasshand Mac mini, test through TestFlight, then submit to the App Store.

## Why do I need a Mac to build an iPhone app?

iPhone apps are built with Xcode, and Xcode only runs on macOS. Your agent can write Swift on Linux or Windows all day, but the build, the signing and the simulator need a Mac.

## What do I need to publish an iPhone app?

|  | What it is | Cost |
|---|---|---|
| Apple Developer Program | Lets you use TestFlight and the App Store | $99 a year |
| A Mac | Runs Xcode | $90 a month from Glasshand, or your own |
| An iPhone | Shows how the app really behaves | $60 a month from Glasshand, or your own |

Prices checked December 22, 2026. Apple’s fee varies by region.

## How do I get from code to the App Store?

### 1. Write the code anywhere

Keep working where your agent already runs. Put the project in a Git repository so the Mac can pull it.

### 2. Build on the Mac

Your agent opens the project in Xcode, builds it and tries it in a simulator. Apple requires uploads to be built with Xcode 26 or later.

### 3. Sign it

Sign in to Xcode with your developer account and let it manage the certificates. Do the sign-in yourself: this account can publish under your name.

### 4. Send it to TestFlight

Upload the build, then invite testers. People on your own team can start without waiting for Apple. The first build for outside testers needs a review.

### 5. Test on a real iPhone

Install TestFlight on the iPhone and open your build. Check the things a simulator cannot show you: real speed, text codes and links to other apps.

### 6. Submit it

Add screenshots, a description and privacy details in App Store Connect, then send the app to Apple for review.

## What are the limits on TestFlight?

### 100 on your team

People in your developer account

### 10,000 outside

After the first build passes Apple’s beta review

### 90 days

Then a build expires and you upload a new one

## What is the best way to get a Mac for the build?

|  | Best for |
|---|---|
| A build service | Automatic builds from a repository, with nobody watching a screen |
| A Mac by the hour | One release, or a few long build days a month |
| A Mac by the month | An agent that builds most days and keeps its setup |
| Your own Mac | Daily work for a year or more |

[Hourly and monthly Macs compared](https://glasshand.com/compare/cloud-macs)

## What if my product builds iPhone apps for customers?

Keep writing code on the servers you have, then send each build to a Mac. Plan on one Mac for each build that runs at the same time, and an iPhone for each test. Keep every customer’s app in their own Apple developer account.

**Building an app maker or coding tool?** We can help you size the Macs and iPhones. [Book a demo](https://glasshand.com/demo).

## Questions

### Can I build an iPhone app on Windows or Linux?

You can write one there. The final build and signing need Xcode, which only runs on a Mac.

### Can my agent submit the app by itself?

It can prepare everything. Keep the developer account sign-in and the final submit for yourself.

### Do I need a real iPhone to publish an app?

Not to upload. But Apple advises trying your app on a real device, because a simulator does not match its speed or all its features.

### Which macOS does Xcode need?

Xcode 27.3 needs macOS Tahoe 26.6 or later.

[More questions in the FAQ](https://glasshand.com/faq)

## Sources

- [Apple: Developer Program enrollment](https://developer.apple.com/support/enrollment/)
- [Apple: Upcoming requirements](https://developer.apple.com/news/upcoming-requirements/)
- [Apple: Xcode versions and system requirements](https://developer.apple.com/support/xcode/)
- [Apple: TestFlight](https://developer.apple.com/testflight/)
- [Apple: TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview)
- [Apple: Running your app on simulated or physical devices](https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices)

Last checked December 22, 2026. Source: https://glasshand.com/guides/ship-an-iphone-app-without-a-mac
