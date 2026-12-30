---
marp: true
theme: abuxton
paginate: true
draft: true
title: "TITLE"
description: "One line that appears on the index page."
footer: "abuxton.github.io"
---

<!-- _class: lead -->

# TITLE

What this talk is about.

<!--
Speaker notes go in comments like this one.
-->

---

# Introductions first!

I've a background in scratching around in the guts of disparate and deprecated systems, both technological and physical. I'm a former lots of things: project manager, system administrator, university technician, product owner, consultant and chef! (The food type.)

![bg right:45% fit](../../assets/_shared/_images/me_fire_cmoss_e42014.jpg)

---

# A slide with a picture

- Put pictures in this deck's `_images` folder
- `![bg right:45% fit](_images/picture.png)` puts one on the right
- `![bg fit](_images/picture.png)` fills the slide

---

<!-- _class: columns -->

# A slide with code

- Text on the left
- Code on the right

```hcl
resource "aws_instance" "example" {
  tags = {
    Owner = "Terraform"
  }
}
```

---

<!-- _class: lead -->

# Q & A

Feel free to ask, I may even have an answer!
