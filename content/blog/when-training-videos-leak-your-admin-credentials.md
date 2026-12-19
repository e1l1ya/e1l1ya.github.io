---
title: "When Training Videos Leak Your Admin Credentials: A Real WordPress Bug Experience"
date: 2025-11-07
tags: ["WordPress", "Penetration Testing", "Security"]
summary: "How a publicly accessible WordPress uploads folder exposed EXIF metadata and, in a single unblurred video frame, full admin credentials."
draft: false
---

![AI image of Admin tutorial video](/blog/when-training-videos-leak-your-admin-credentials/hero.png)

Hello my fellow, I'm **Eiliya Keshtkar** web and mobile pen-tester

In a private pen test, the target was running the latest version of WordPress, and the theme and plugins seemed fully hardened, so instead of chasing classic input validation bugs, I focused on logical flaws and custom code.

I also checked authorization issues by creating test accounts and comparing requests nothing came up. I was starting to feel stuck when a quick scan revealed something small but critical: the `/wp-content/uploads/` folder was misconfigured.

## Discovery

Since the uploads folder was publicly accessible, I started reviewing the files. PDFs and most images didn't contain sensitive information, but some images' metadata included location, date, and even the phone brand.

Using files in uploads folder I report two bug:

1. **Image metadata disclosure (reported)**

Some uploaded images contained EXIF metadata: GPS location, capture date, and device model. Public access to those files meant leakage of operational and personnel location info.

**2) Credentials visible in a video frame (reported — high impact)**

I reached the training videos: five large files meant for admin tutorials. Most of the video content was mundane, showing WordPress panel interactions, but a simple idea struck me zoom in on the login moments.

In one video, for a single frame (less than a second), the login fields were fully visible and unblurred. Those credentials worked perfectly, giving full **admin access** to the site.

## Lessons Learned

This report was particularly interesting to me because I was able to reach a video through a publicly accessible uploads folder and gain the highest level of access without encountering a direct vulnerability on the site itself.
