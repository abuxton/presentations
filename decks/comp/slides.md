---
marp: true
theme: abuxton
paginate: true
title: "Complementary, not Competitive"
description: "Using seemingly competitive DevOps tools together, and agreeing where the boundaries sit."
header: "March 2016"
footer: "@digitaladept · abuxton.github.io"
---

<!-- _class: lead -->

# Complementary, not Competitive!

## A discussion of using seemingly competitive technology in a complementary way!

![bg right:45% fit](_images/muppetspairprogramming.jpg)

---

<!-- _class: dense -->

# Introductions first!

A need to support my coffee addiction has taken me around the world, working with and supporting all manner of development teams. The same addiction has got me through long days and nights of platform integrations, firefighting and launch management in startups, gaming, finance and most fields of enterprise.

Feel free to buy me a coffee and ask my opinion on anything to do with technology, DevOps, system architecture or configuration management.

![bg right:45% fit](../../assets/_shared/_images/me_fire_cmoss_e42014.jpg)

---

## A discussion of using seemingly competitive technology in a complementary way!

<video src="_avi/muppetspairprogramming.mp4" controls></video>

---

# Initial thoughts!

## Let's see who's on which side of the room

- Platform architecture.
- Operating systems.
- Programming languages.
- Design patterns.
- Methodologies.
- Daddy or chips?

---

<!-- _class: lead -->

# Seemingly competitive technology!

---

![bg fit](_images/operating-system.png)

---

![bg fit](_images/ITAutomation.png)

---

![bg right:45% fit](_images/CMs.jpg)

# Complementary usage!

### It doesn't have to be one or the other!

---

# But we all need boundaries

### Relationships within organisations, as well as between products and their implementations

---

# Building those relationships

So you want to use Docker in production. No, let's not get dragged into that argument too. Let's look at what it means you need to think about.

- A node to host the containers.
- A deployment of Docker, maybe a container server too.
- Firewall rules for the container server.
- Moving the Dockerfile to the server, kicking off the build and managing the container.
- Monitoring all the things.

---

# Then who and what goes where?

- Provisioning the Docker container server and the node: provisioning or orchestration (VMware, AWS, Azure, OpenStack, Cobbler or Razor).
- Installing the container server and Docker: configuration management.
- Firewall rules: configuration management.
- Kicking off the Docker build and managing it: configuration management or orchestration.
- Monitoring: more provisioning and configuration management.

---

# From where I'm standing

- Provision a server to be a Puppet master and a management node.
- Configure the management node with Puppet to talk to the cloud or virtualisation service of your choice.
- Use Puppet to provision nodes as the Puppet master, the Docker container server and the platform servers.
- Use a boot script to deploy the Puppet master in the cloud, and deploy Puppet on the platform servers.
- Use Puppet to configure the Docker server, and to install and configure Docker on the platform nodes. Or maybe a Kubernetes server, with agents on the nodes.
- Then the containers can be managed by whatever the container owners fancy, driven by the integration scripts or orchestration they choose.

---

# Look Mum, no competition!

## That's right, Puppet as a key technology, but complemented.

**Puppet** features strongly in my stories, but so do **AWS** or **vSphere**, **Ruby**, **Python** or **shell scripts**, and **RightScale** with **Cobbler**.

<!--
Recognise the boundaries of each product, communicate its sphere of responsibility to each party in a community or organisation, then manage, monitor and react to changes in that sphere. Complementary, not competitive!
-->

---

# How do you use this idea?

"How do I start with Puppet?" is one of those questions we're asked every day!

- Recognise the boundaries of what you want to use Puppet for.
- Recognise what your users want from Puppet, and what their stake is.
- Recognise where the boundaries cross, so you know the hurdles you'll have to get over.

If you figure out how to do that first time, tell me how!

---

# Puppet encourages you to use Puppet this way

- Abstraction of operating system default providers (yum, systemd etc.).
- Open, documented API endpoints for integration.
- Documented extensions for integration with third-party systems.
- Transparent integration with complementary software, **Facter** and **MCollective**.
- Integration with standard systems.

<!--
Puppet don't make a package manager, a service manager or a version control system.
-->

---

<!-- _class: lead -->

# Where do we start?

---

<!-- _class: lead -->

# Q&A?

---

<!-- _class: lead -->

![w:800](../../assets/_shared/_images/thankyou_cloud.jpeg)

[Photo: wwworks on Flickr](https://www.flickr.com/photos/wwworks/4759535950)

---

# Credits

### We all 'borrow' pictures from somewhere!
