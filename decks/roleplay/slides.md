---
marp: true
theme: abuxton
paginate: true
title: "Roles-First Implementation"
description: "Role and profile-led Puppet development, a little like Minecraft."
header: "November 2015"
footer: "@digitaladept · abuxton.github.io"
---

<!-- _class: lead -->

# Roles-first implementation!

![bg right:45% fit](_images/learning-puppet-basic-thing-64-638.jpg)

---

<!-- _class: dense -->

# Introductions first!

A need to support my coffee addiction has taken me around the world, working with and supporting all manner of development teams. The same addiction has got me through long days and nights of platform integrations, firefighting and launch management in startups, gaming, finance and most fields of enterprise.

Feel free to buy me a coffee and ask my opinion on anything to do with technology, DevOps, system architecture or configuration management.

![bg right:45% fit](../../assets/_shared/_images/me_fire_cmoss_e42014.jpg)

<!--
- One of Puppet Labs' London-based Professional Services Engineers, from a background in the London startup community with a heavy leaning towards DevOps culture.
- The need to support my coffee addiction has taken me around the world, working with and supporting all manner of development teams. The same addiction got me through long nights of firefighting and launch management for various game titles at EA, before I joined Puppet Labs.
-->

---

# Role and profile-led development!

## The architect's approach, maybe!

- Identifying the roles first.
- Using roles and profiles as placeholders?
- It's a little like Minecraft!
- Does this work for everyone?

---

<!-- _class: lead -->

# Roles lead the way.

---

# Know your roles!

## You're not shooting for the unknown

- Seriously, who ever started with Puppet in a truly green field?
- Load balancers, applications, environments, data centres, clients and more!

---

# They're not set in stone!

## Don't be scared to get it wrong.

You won't recognise all the roles the first time, but you can start by calling out the ones you do know.

- This doesn't mean you'll have to Puppetise them!
- They change.
- They don't all survive!
- The ones you missed may surface at any time!

---

<!-- _class: lead -->

# How do profiles fit in?

---

# Placeholders

## Yeah, literally bookmarks.

Profiles as placeholders are a more difficult concept, but not all of them.

- Setting expectations.
- Pseudo Puppet code!
- Prototyping.

---

<!-- _class: dense -->

# It's a little like Minecraft!

## Stay with me, honest...

You've either played it or you haven't. But everything in Minecraft is layers of building blocks in collections. Your mountain is made up of dozens of layered blocks, recognisable as a mountain, but not always the same core materials as the next one.

Your crafting table is made of the same components as mine. Sorry, I said crafting table. I meant Jenkins server!

![bg right:45% fit](_images/crafting-table.png)

---

# Pseudo Puppet code

## I could be suggesting you use RSpec!

```puppet
class roles::build_server {
  #classes = hiera('roles::build_server::classes')
  classes = [
    'profiles::base',
    'profiles::build_server',
  ]

  notify{ ${classes}:
    message => "Include ${title}",
  }

}
```

---

# Proto Puppet code

## It's alive!

```shell
[peadmin@master ~]# mco puppet runonce -C roles::build_server
```

Using classification we can prototype the classification methodology, the ENC and the infrastructure.

We can review the run and the notifications in the Puppet console, and start to build up graphs of the model for our implementation.

---

# Don't be scared to start again

## XKCD, it's that or kittens!

![bg right:45% fit](_images/xkcd_git_1597.png)

---

<!-- _class: lead -->

# Something to think about!

---

# Does this approach work?

## Somewhat. It depends on you!

It honestly depends on your approach, your responsibility and your ability to see the end objective.

---

# This isn't for everyone.

## Really, it's not!

- Some people can't see the wood for the trees.
- Try it for yourself and find out.

But don't be afraid to realise you were wrong, and that you need to refactor the roles and extend the profiles.

---

# Application orchestration

## Here's a thought for you.

[Application Management](https://puppetlabs.com/introducing-puppet-application-orchestration) is coming soon. This approach is even more valid if you're looking to the future, and that's part of your strategy.

- The application tiers lean heavily on roles and profiles.
- Knowing the relationship between the parts of your application will be massively important.

---

<!-- _class: lead -->

# Q&A?

---

<!-- _class: lead -->

![w:800](../../assets/_shared/_images/thankyou_cloud.jpeg)

[Photo: wwworks on Flickr](https://www.flickr.com/photos/wwworks/4759535950)

---

# Credits

## Yeah, I'm not that talented!

- [Craig Dunn](https://puppetlabs.com/presentations/designing-puppet-rolesprofiles-pattern)
- [Gary Larizza](https://puppetlabs.com/blog/git-workflows-puppet-and-r10k)
- [Minecraft](http://www.pixelpapercraft.com/print/minecraft-block)
- [XKCD](https://xkcd.com/1597)
- [Title image: Ger Apeldoorn](http://puppetspecialist.nl/MPIpres/#1)
