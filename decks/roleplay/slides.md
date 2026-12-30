---
marp: true
theme: abuxton
paginate: true
title: "Roles First Implementation"
description: "Role and profile led Puppet development, a little like Minecraft."
footer: "@digitaladept · abuxton.github.io"
---

<!-- _class: lead -->

# Roles First Implementation!

![bg right:45% fit](_images/learning-puppet-basic-thing-64-638.jpg)

---

# Who am I?

- One of Puppet Labs London based Professional Service Engineers, coming from a background in the London start up community with a heavy leaning towards the devops culture.
- The need to support my coffee addiction has taken me around the world working with and supporting all manner of development teams. The same addiction supported me through long nights of fire fighting and launch management for various game titles within EA, before I joined Puppet Labs.

### Feel free to buy me a coffee.

#### @digitaladept

#### abuxton on github

---

# Role and Profiles lead development!

## The architects approach, maybe!

- Identifying the Roles first.
- Using Roles & Profiles as placeholders?
- Its a little like minecraft!
- Does this work for everyone.

---

<!-- _class: lead -->

# Roles lead the way.

---

# Know your Roles!

## Your not shooting for the unknown

- Seriously who ever started with Puppet in a truley green field?
- Load balancers, applications, environments, datacenters, clients and more!

---

# They are not set in stone!

## Don't be scared to get it wrong.

You won't recognise all the roles first time, but you can start by calling out the ones you do know.

- This does not mean you'll have to Puppetize them!
- They change.
- They don't all survive!
- The ones you missed may surface at anytime!

---

<!-- _class: lead -->

# How do Profiles fit in?

---

# Place Holders

## Yeah, literally bookmarks.

Profiles as place holders are more dificult concept, but not all of them.

- Setting expectation.
- Psuedo Puppet code!
- Prototyping.

---

<!-- _class: dense -->

# Its a little like Minecraft!

## Stay with me, honest...

You've either played or you have not. But every thing in Minecraft is layers of buildings blocks in collections. Your mountain is made up of dozens of layered blocks, recognisable as a mountain and not always the same core materials as the next one.

Your Crafting Table is the same components as mine. Sorry I said Crafting Table, I meant Jenkins server!

![bg right:45% fit](_images/crafting-table.png)

---

# Psuedo Puppet Code

## I could be suggesting you use Rspec!

```puppet
class roles::build_server {
  #classses = hiera('roels::build_server::classes')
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

# Proto Puppet Code

## Its alive!

```shell
[peadmin@master ~]# mco puppet runonce -C roles::build_server
```

Using classification we can prototype the classification methodology, the ENC, and the infastructure.

We can review in the Puppet Console the run, the notifications and start to build up graphs of the model for our implimentation.

---

# Don't be scared to start again

## XKCD, its that or kittens!

![bg right:45% fit](_images/xkcd_git_1597.png)

---

<!-- _class: lead -->

# Something to think about!

---

# Does this approach work?

## Somewhat it depends on you!

It honestly depends on your approach, responsibility and ability to see the end objective.

---

# This is not for everyone.

## Really its not!

- Some people can not see the wood for the trees.
- Try it for your self and find out.

But do not be afraid to realise you were wrong, you need to refactor the roles, and extend the profiles.

---

# Application Orchestration

## Here's a thought for you.

[Application Management](https://puppetlabs.com/introducing-puppet-application-orchestration) is coming soon, this approach is even more valid if your looking to the future and that as part fo your strategy.

- The application tiers strongly leverage Roles and Profiles.
- Knowing the relationship between the parts of your application will be massively important.

---

<!-- _class: lead -->

# Q&A?

---

# Credits

## Yeah I'm not that talented!

- [Craig dunn](https://puppetlabs.com/presentations/designing-puppet-rolesprofiles-pattern)
- [Gary Larizza](https://puppetlabs.com/blog/git-workflows-puppet-and-r10k)
- [Minecraft](http://www.pixelpapercraft.com/print/minecraft-block)
- [XKCD](https://xkcd.com/1597)
- [Title image - Ger Apeldoorn](http://puppetspecialist.nl/MPIpres/#1)
