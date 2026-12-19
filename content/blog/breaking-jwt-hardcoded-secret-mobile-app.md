---
title: "Breaking JWT: How I Found a Hardcoded Secret in a Mobile App"
date: 2025-10-12
tags: ["JWT", "Penetration Testing", "Mobile Penetration Test", "Reverse Engineering", "API"]
summary: "Decompiling an APK led to a native library hiding a Base64-encoded JWT signing key — and the key was enough to forge admin tokens."
draft: false
---

*I'm Eiliya Keshtkar, a web and mobile security researcher and Pentester.*

![JWT Secret Token](/blog/breaking-jwt-hardcoded-secret-mobile-app/hero.png)

Hello fellows, on a private pentest two target was in scope, the website `victim.com` and the mobile app `victim.apk`. While most of the time others focused on crawling the web panel and testing inputs, I target the APK. Mobile clients contain hidden clues, such as endpoints, auth flows, and crypto choices, and starting there is often the fastest path to a Deeply understand the API endpoints.

Mobile clients are like unexplored islands. They appear calm, but decompiling an APK reveals an entire ecosystem of custom authentication flows, embedded endpoints, token management, and cryptographic shortcuts.

The first thing I did was decompile the APK using Jadx UI and start reading through the source code. Something felt off. I noticed functions being called that were never defined anywhere in the Java code. That immediately suggested native code.

I started searching the application package for `loadLibrary` calls and found one in the `VictimApplication` class:

```java
public class VictimApplication extends Application{ 
  static {
      System.loadLibrary("native-lib");
      isInBackground = false;
  }
}
```

This told me the app was loading a native library named `native-lib`. The next step was to analyze it. I exported the `.so` file from Jadx UI by going to **Resources > lib**, selecting the library, right-clicking, and choosing **Export**. Now it was ready to load into Ghidra for deeper analysis.

![Export so file](/blog/breaking-jwt-hardcoded-secret-mobile-app/export-so-file.png)

After exporting the `native-lib` `.so` file from Jadx UI, I loaded it into Ghidra for analysis. In the functions section, one immediately caught my eye: `Java_com_victim_jwt_key`. Opening it in the decompiled C view revealed a lot of familiar patterns memory allocations, Base64 strings, and decoding logic.

```c
undefined8 Java_com_victim_jwt_key(long *param_1)
{
  char *pcVar1;
  void *pvVar2;
  long lVar3;
  undefined8 *puVar4;
  undefined8 uVar5;
  undefined8 local_70;
  undefined8 uStack_68;
  undefined8 *local_60;
  byte local_50 [16];
  void *local_40;
  long local_38;

  lVar3 = tpidr_el0;
  local_38 = *(long *)(lVar3 + 0x28);

  /* allocate enough room for four 8-byte chunks + a null byte */
  puVar4 = (undefined8 *)operator.new(0x30);

  /* write the four 8-byte little-endian ASCII chunks that form the Base64:
     "JnZpY3RpbXNlY3JldCshQCM3MzkxJV4=" (=> "&victimsecret+!@#7391%^" after decode) */
  puVar4[0] = 0x70523359705a6e4a; /* "JnZpY3Rp" (little-endian 8-byte word) */
  puVar4[1] = 0x6c4a33596c4e5862; /* "bXNlY3Jl" */
  puVar4[2] = 0x334d435168734364; /* "dCshQCM3" */
  puVar4[3] = 0x3d34564a786b7a4d; /* "MzkxJV4=" */

  /* null-terminate the ASCII buffer after the 32 bytes (safe because we allocated 0x30 bytes) */
  *(undefined *)((char *)puVar4 + 32) = 0;

  /* same decode call parameters used previously */
  uStack_68 = 0x18;
  local_70 = 0x21;
  local_60 = puVar4;

  /* perform base64 decode into local_50 (or allocate into local_40 depending on decoder) */
  base64_decode(local_50, &local_70);

  /* tagging / pointer selection logic preserved from the original */
  pvVar2 = (void *)((ulong)local_50 | 1);
  if ((local_50[0] & 1) != 0) {
    pvVar2 = local_40;
  }

  /* call the same virtual method (vtable offset 0x538) passing the decoded bytes */
  uVar5 = (**(code **)(*param_1 + 0x538))(param_1, pvVar2);

  /* free any heap allocation returned by base64_decode if used */
  if ((local_50[0] & 1) != 0) {
    operator.delete(local_40);
  }

  /* free the temporary buffer we allocated */
  operator.delete(puVar4);

  /* stack protector check preserved */
  if (*(long *)(lVar3 + 0x28) == local_38) {
    return uVar5;
  }

  /* not expected to return here */
  __stack_chk_fail();
}
```

The function (Java_com_victim_jwt_key) allocated memory for four 8-byte chunks and then wrote a hardcoded Base64 string into them. The easiest way to understand this code is to give it to ChatGPT.

```text
JnZpY3RpbXNlY3JldCshQCM3MzkxJV4=
```

Decoding it revealed the secret key:

```text
&victimsecret+!@#7391%^
```

This key was then passed back into the app through a virtual method call. It was obvious at this point: the app relied on a hardcoded secret inside the native library to sign JWTs.

Armed with this knowledge, I copied a JWT token issued by the app, pasted it into [jwt.io](https://jwt.io), replaced the secret with the decoded key, modified some payload data, and regenerated the signature. Then resent the request and it worked. The server accepted the forged JWT, confirming that the key I found in the native library was indeed the secret used for authentication.
