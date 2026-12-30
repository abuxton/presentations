---
marp: true
theme: abuxton
paginate: true
title: "Automating, Configuring and Managing Security"
description: "Standards, remediation, assurance and reporting, and how they tie into Puppet."
header: "February 2020"
footer: "@digitaladept · abuxton.github.io"
---

<!-- _class: lead -->

# Automating, Configuring and Managing Security

![bg right:45% fit](_images/security-it_security_framework_mobile.png)

---

<!-- _class: dense -->

# Introductions first!

A need to support my coffee addiction has taken me around the world, working with and supporting all manner of development teams. The same addiction has got me through long days and nights of platform integrations, firefighting and launch management in startups, gaming, finance and most fields of enterprise.

Feel free to buy me a coffee and ask my opinion on anything to do with technology, DevOps, system architecture or configuration management.

![bg right:45% fit](../../assets/_shared/_images/me_fire_cmoss_e42014.jpg)

---

<!-- _class: dense -->

# Standards, benchmarks and more...

### It's important to recognise what the approaches have in common.

- What, or who, is asserting the standard you comply with.
- What provides the *capability* to test for *compliance*, *remediate* or implement *assurance*.
- How to manage exceptions and expectations, and take *responsibility*.
- How to report or *communicate* these elements.

![bg right:45% fit](_images/sec_complience_blackboard.jpg)

---

# State of the Union

How do you work out where you pass and where you currently fail?

- Inventory tools such as Facter and Ohai.
- Ad hoc scripts and reports with utilities such as Bolt or Ansible.
- Scanning applications such as Nessus.
- Partial coverage from infrastructure tools such as Satellite.

---

# Remediation and assurance

- Ad hoc remediation with user-driven actions, scripts, or orchestration tools such as Puppet Bolt tasks and plans.
- Long-term initial remediation with image management, template development or containerisation.
- Assurance with automation or configuration management such as Salt, SCCM or Puppet.
- How do we communicate exceptions?

---

# Communication and reporting

- Report the State of the Union.
- Report remediation.
- Report assurance.
- Business analysis on both.

![bg right:45% fit](_images/xkcd_2166_stack.png)

---

# How does this tie into Puppet?

- Facter, the inventory service, PQL or Bolt tasks for inventory and discovery.
- Bolt or Puppet for remediation.
- Puppet for assurance.
- Console, Remediate and Impact Analysis for reporting, or Bolt apply plans and Bolt reports.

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

- <https://xkcd.com/2166/>
- <https://www.optimisingit.co.uk/information-security-standards/>
- <https://cybersecurityreviews.net/2019/06/03/top-7-it-security-frameworks-and-standards-explained/>
- <https://www.marc.org/Government/Cybersecurity/Regional-Framework/Standards>
