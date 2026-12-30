---
marp: true
theme: abuxton
paginate: true
title: "Chicken or the Eggs"
description: "Getting started with configuration management: where do you start, and what comes first? First aimed at PUG London 2014."
header: "April 2014"
footer: "@digitaladept · abuxton.github.io"
---

<!-- _class: lead -->

# Chicken or the Eggs!

![bg right:45% fit](_images/cote-orson-jimdavis.png)

---

<!-- _class: dense -->

# Introductions first!

A need to support my coffee addiction has taken me around the world, working with and supporting all manner of development teams. The same addiction has got me through long days and nights of platform integrations, firefighting and launch management in startups, gaming, finance and most fields of enterprise.

Feel free to buy me a coffee and ask my opinion on anything to do with technology, DevOps, system architecture or configuration management.

![bg right:45% fit](../../assets/_shared/_images/me_fire_cmoss_e42014.jpg)

---

# Chicken and eggs in tech!

## Getting started with configuration management

- Where do you start?
- What comes first?
- What is the best approach to adoption?
- What if I told you there's no single answer?

---

# Where do you start?

---

# Problems

## Do we always have them?

- What problems does configuration management solve?
- What tools does configuration management give you to help?
- What if you don't have any problems right now?

<!--
Problems

- Auditing - Facter for infrastructure, PuppetDB for auditing the estate, report handlers for code application
- Reporting - report handlers
- Monitoring - console and report features

Tools

- Tools deployment - Facter, Puppet lib
- Tooling - Puppet resource
- Facter
- Command and control - MCollective
-->

---

# Solutions

## What are some solutions, or things we all need?

Puppet has its own "chicken and eggs"! But what do we normally want? What are our eggs?

- Tooling - Tools to make life easier.
- Auditing - We all need to know things about our infrastructure.
- Reporting and logging - We should all have visibility of what's happening.
- Inventory discovery - We all carry toolkits that let us see information about our estate.
- Management - It's not much of a configuration management talk otherwise!

---

<!-- _class: dense -->

# Puppet's toolset

Puppet comes with solutions for some of the things! I'm going to talk about them in the order you normally encounter them.

- Facter - Infrastructure auditing, expandable tooling.
- Puppet - The Puppet Labs domain-specific language (DSL) and resource abstraction layer (RAL). Tools for inventory and management at the command line and in code.
- MCollective - Management, orchestration, or command and control. It can provide simple reporting, and expose Facter for auditing.
- Console service and ENC - Exposes the data you do have, and shows you reports and log information.
- Puppet API - The Puppet API, or PuppetDB directly, lets you to see all the data exposed.
- Hiera - Data abstraction and data lookup tooling.

---

# Adoption, use all the things!

![bg right:45% fit](_images/hubot.png)

---

![bg fit](_images/whatif-logo-xkcd.png)

<!--
What if I told you a configuration management tool doesn't have to be used for management? Or even configuration?
-->

---

# Domain-specific language (DSL)

## One 'syntax' to rule them all!

- No, I don't only mean the Puppet DSL.
- No, I'm not about to say go and use Ruby. But I am going to mention Ruby.
- I am going to tell you it's good to make a choice!

---

# Installation

## Well, it is the obvious place to start!

Let's be honest, this is the easiest thing to get over. No one in the software space is making it hard to install their software any more! But it's one of the regular **chicken or eggs** we all face.

---

# Facter

## Fact(er), not Fact(or)! Yeah, we've all done that!

If you just installed Facter, with or without Puppet, what would you gain?

- Unified deployment for scripts!
- Unified inventory mechanism!
- Dependable execution path!

With Puppet, you even get a deployment mechanism!

---

# Puppet RAL

## Resource abstraction for fun and profit!

What is the Puppet RAL worth to you? Even if you don't configure with Puppet!

- Command line tool with execution.
- Inventory and a simplified workflow?
- Platform abstraction for scripting!
- Extensible, with logging, reporting and support for remote execution?

---

# Puppet's database and APIs

## Let's not talk SQL!

Puppet's deployment of PostgreSQL and PuppetDB, combined with the Puppet API, gives you unrivalled integration.

- A central point for querying Facter, and resources should you choose.
- A central point for exposing this data to custom tools.

Now we even have the [Puppet Query Language](https://docs.puppetlabs.com/puppetdb/master/api/query/v4/pql.html)

---

# MCollective

## Pulling strings with Puppet!

Puppet Enterprise takes the hard work out of deploying MCollective, and in coming releases Puppet will expose more of the GUI for driving orchestration from the console.

---

# Reporting

- Puppet reports everything. You decide where to and how.
- Puppet's actions go to the OS system log by default, but you can control this too.
- Full Puppet reports can be post-processed to any system of your choice.

---

# Auditing

## Puppet can audit, but it's often abused and misused.

- Audit distinct resources.
- Understand that it audits every time it runs.
- Understand the different overheads for the different audit mechanisms.

---

# Application orchestration

## Deployment workflow management as a service

- Requires producers and consumers.
- Although it's part of the supported product, it's not widely used in anger 'yet'.
- When it is, it should be accompanied by community support.

---

# Community-supported solutions

## Don't lay the same eggs!

- forge.puppetlabs.com
- github.com
- Internal .gov projects.

---

# Puppet open source solution

Well, 'free' as in you don't pay to use it, but like everything, there's still an investment.

- Recent changes to the all-in-one installer.
- POSS now uses the same file structure as PE.
- You lose some of the tools, but not all of them.
- Community modules and work make up for a lot of the gaps.

---

# Masterless

## OK, I'm stealing all your questions!

It's OK, you just lose some of the tools, but not all of them.

---

# There is no spoon!

## See, I said it.

Puppet Enterprise is a toolbox. Use it as you would any other tool. **The way that works best for you**.

- Read the manual, [docs.puppetlabs.com](http://docs.puppetlabs.com).
- Watch the user-created videos.
- Try using what someone else did before you, [forge.puppetlabs.com](http://forge.puppetlabs.com).
- See how far you get using it the way we recommend.
- Don't be afraid to try doing it another way.

---

<!-- _class: lead -->

# Q&A

## That's all folks, thank you!

It's either time for someone else to bore you to sleep, or time to go to the bar!

---

<!-- _class: lead -->

![w:800](../../assets/_shared/_images/thankyou_cloud.jpeg)

[Photo: wwworks on Flickr](https://www.flickr.com/photos/wwworks/4759535950)

---

# Credits

#### Images

- whatif.xkcd.com
- <http://garfield.com/jim-davis>
- <https://octodex.github.com/images/hubot.jpg>
- [http://charlottemoss.co.uk](http://charlottemoss.co.uk)

#### Reference

<https://github.com/philsturgeon/dbad/blob/master/LICENSE-en.md>
