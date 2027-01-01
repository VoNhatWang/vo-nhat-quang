---
title: KCSC Recruitment 2027
description: Six web security challenges and lessons on server-side state, access control, and data handling.
category: Web Security
challengeCount: 6
order: 1
---

KCSC Recruitment 2027 featured six web challenges across three difficulty levels. This write-up covers the security question behind each challenge and the lessons that apply to testing or reviewing web applications.

## click2flag

**Easy · Application state**

The opening challenge asks where an application verifies a player's progress. When a business rule depends on the user's previous actions, the server should own and validate that state before granting access or returning the outcome.

## PorschePayday

**Easy · Search and business logic**

This challenge shifts the focus from individual requests to the integrity of the entire workflow. Payment details and transaction status should be checked together so business rules hold at each step. When search input reaches a database, parameterized queries keep the input separate from the query itself.

## pika2

**Medium · Sessions and authorization**

The challenge features an image resizing application. It brings session handling, user input, and authorization decisions together. When reviewing the application, distinguish who the user is from what that user can do with each object, and enforce both checks on the server.

![The Trainer Lab introduction in the pika2 challenge](../../assets/writeups/pika2-trainer-lab.png)

## Đan Các

**Medium · File handling**

Uploaded files pass through several processing stages and have their own lifecycle. Apply file type and size restrictions, isolate storage, and enforce the same access policy when files are read, saved, or cleaned up.

## Ghost Admin

**Medium · Access control**

This challenge focuses on the boundary between regular users and administrative actions. Verify permissions where each sensitive action is performed, even when the interface hides that action from regular users.

## screening

**Hard · Parameter handling**

This challenge concerns how an application distinguishes input sources and prioritizes values when processing a request. Declare where each field comes from, validate its type, and use the same normalized value during validation and processing.

## Takeaways

- Verify business rules and permissions at the point where the action is performed.
- Normalize data at the application boundary and use the same values throughout processing.
- Test the complete workflow when it spans multiple steps, input sources, or permission levels.
