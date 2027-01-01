# ADR 0002: Hosting for the portfolio site

- **Status:** Accepted
- **Date:** 2027-01-01

## Context

The site is a small set of static files: about 30 files and less than 1 MB. Recruiters open it, so it must be available even when I am working on something else.

I already pay for a server at Hetzner, where I run my own applications with Kubernetes and ArgoCD. I use it to learn, so I change it often.

## Options

| Option                         | In favor                                                      | Against                                                                          |
| ------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| My own server                  | No extra service, and I already know how to operate it        | If the server fails, the portfolio fails too. It has no backups or alerts yet    |
| Vercel or a similar platform   | Ready in minutes                                              | Hides the parts that I want to learn: storage, cache, permissions                |
| **AWS with S3 and CloudFront** | No server to maintain, files close to each visitor, low price | More parts to configure, and a paid account that can generate unexpected charges |

## Decision

Publish the site on **AWS**:

- A **private S3 bucket** stores the files.
- **CloudFront** is the only service that can read it, and delivers the site over HTTPS.
- **Terraform** describes the resources. Its state is in a separate private bucket, with versions and a lock.
- **GitHub Actions** publishes with a temporary permission that only works for the `main` branch.
- The **DNS** stays in Porkbun.

My own server keeps the applications that need running processes.

### Why I chose it

The portfolio must not depend on the server where I practice. These files don't need a running process, so keeping one only for them would add work without a benefit. It also gives me real experience with AWS and Terraform, which I had only studied in a course.

## Consequences

**Good**

- A mistake on my server doesn't take the portfolio down.
- There are no AWS keys to store, leak or renew.
- I can go back to an earlier version by publishing its files again, for seven days.

**Costs**

- I apply the Terraform changes by hand. The pipeline would need much broader permissions to do it.
- The DNS records are also changed by hand, and Terraform can't check them.
- The account can generate charges. A monthly budget of 1 USD sends me an email, but it doesn't stop the spending.
- An external monitor checks the site every five minutes, so a short failure can pass unnoticed.
