---
marp: true
theme: abuxton
paginate: true
title: "Terraform with Compliments"
description: "Using Terraform alongside Packer, configuration management and day 2 tooling, rather than in competition with them."
header: "November 2022"
footer: "abuxton.github.io"
---

<!-- _class: lead -->

# Complementary Terraform

Using Terraform with other tools such as Packer, configuration management (Ansible, Puppet etc.) and the scripts you use in day 2 operations. A discussion.

![bg right:45% fit](https://imgs.xkcd.com/comics/automation.png)

<!--
- A deck on Terraform, boundaries and lifecycle management, complementary to other tools such as Packer and config management.
-->

---

<!-- _class: dense -->

# Introductions first!

A need to support my coffee addiction has taken me around the world, working with and supporting all manner of development teams. The same addiction has got me through long days and nights of platform integrations, firefighting and launch management in startups, gaming, finance and most fields of enterprise.

Feel free to buy me a coffee and ask my opinion on anything to do with technology, DevOps, system architecture or configuration management.

![bg right:45% fit](../../assets/_shared/_images/me_fire_cmoss_e42014.jpg)

<!--
I've a background in scratching around in the guts of disparate and deprecated systems, both technological and physical. I'm a former lots of things: project manager, system administrator, university technician, product owner, consultant and chef! (The food type.)
-->

---

![bg fit](_images/anders.com-devops_tooling.png)

<!--
- Yeah, that's terrifying!
- What goes where?
- Who does what?
- Who is responsible for X?
- Who made that decision?
-->

---

# Terraform

Let's start with Terraform

- Infrastructure as Code (IaC)
- Declarative modelling language (HCL)
- Deployment, provisioning and platform abstraction

![bg right:45% fit](../../assets/_shared/_images/512px-Terraform_Logo.svg.png)

> It's widely used and community driven, but it's rarely used on its own.

---

# Provisioning

Packer and provisioners

- [Provisioners](https://developer.hashicorp.com/packer/docs/provisioners)
  - Scripting languages
  - Ansible, Puppet, Salt etc. [plugins](https://developer.hashicorp.com/packer/plugins)

![bg right:45% fit](_images/packer-intro-illustration.svg)

> Let's start with a classic example. Terraform can't build images easily, so we extend its capabilities with Packer.

<!--
- Boundaries
    - Packaging images
    - Configuring those images using provisioners
    - Might be the same configuration management tool we'll discuss later
-->

---

# Platform-specific automation

- AWS CloudFormation
- Azure Resource Manager (ARM) templates
- GCP Deployment Manager
- VMware Aria
- Any others you can mention!

![bg right:45% fit](https://imgs.xkcd.com/comics/the_cloud.png)

> At the other end, we have platform-specific automation.

---

# Day 2 operations

- Ansible, Chef, Puppet, Salt...
- Autoscaling configuration
- UI-driven change process
- People-driven change

![bg right:45% fit](_images/trondrift.jpeg)

Who can resist an excuse to use a Tron bike to illustrate DRIFT?!

> In the middle, we have the things that cause change, whether prescriptive or ad hoc.

---

<!-- _class: columns -->

# Responsibilities

- Build or source?
- Deploy or configure?
- Redeploy or reconfigure?
- Change management?
- Drift detection or monitoring?

```hcl
resource "aws_instance" "my-instance" {
...
user_data = << EOF
  #! /bin/bash
  sudo apt-get update
  sudo apt-get install -y apache2
  sudo systemctl start apache2
  sudo systemctl enable apache2
  echo "<h1>Deployed via Terraform</h1>" | sudo tee /var/www/html/index.html
EOF
tags = {
  Owner = "Terraform"
}
}
```

---

<!-- _class: columns dense -->

# Terraform concepts

- Lifecycle management
- State management
  - `state rm`
  - `terraform apply -target`
- Sentinel `on_change` policies

```hcl
resource "aws_instance" "example" {
  # ...

  lifecycle {
    ignore_changes = [
      # Ignore changes to tags, e.g. because a management agent
      # updates these based on some ruleset managed elsewhere.
      tags,
    ]
  }
}
```

> Whichever tool has responsibility, you need to know how to take that responsibility off the others, NOT just Terraform.

<!--
- Puppet, Ansible, Chef (dry-run enforcement)
- Platform-specific tools
-->

---

<!-- _class: lead -->

# Q & A

Feel free to ask, I may even have an answer!

> Feel free to buy me a coffee and ask my opinion on anything to do with technology, DevOps, system architecture or configuration management.

---

<!-- _class: lead -->

![w:800](../../assets/_shared/_images/thankyou_cloud.jpeg)

[Photo: wwworks on Flickr](https://www.flickr.com/photos/wwworks/4759535950)

---

# References

- <https://xkcd.com> always for providing humour and visual entertainment.
- <https://developer.hashicorp.com/terraform>
- <https://developer.hashicorp.com/packer>
- <https://docs.hashicorp.com/sentinel>

> If you want me to remove your intellectual property, feel free to contact me!
