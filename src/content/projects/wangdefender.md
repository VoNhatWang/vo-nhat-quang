## Overview {#overview}

WangDefender is a unified security architecture that combines network defense, data protection, and system performance optimization in one closed-loop platform. Instead of stacking isolated tools, it coordinates three integrated pillars — NetShield, CipherShield, and TurboBoost — around a central Java Orchestrator. The project won third place at VISEF 2025–2026 and remains a private project: its source code and full technical report are not publicly available.

## Architecture {#architecture}

WangDefender uses a layered, modular design split into a backend processing core and a frontend control dashboard.

- **Backend (system core):** a central Java Orchestrator unifies NetShield, CipherShield, and TurboBoost, provides RESTful APIs for configuration and control, and maintains real-time bidirectional communication over TCP using WebSocket.
- **Frontend (control dashboard):** a real-time monitoring, configuration, and analysis interface that lets administrators observe system state, investigate incidents, and intervene visually.

The three pillars operate as one closed loop — analyze, protect, and optimize — sharing data and responding together rather than waiting for independent tools to act.

## NetShield — adaptive multi-layer network defense {#netshield}

NetShield implements defense across the TCP/IP stack, combining kernel-level processing (driver and network stack) with flexible userspace logic for very low-latency detection and mitigation:

- **XDP (C, kernel driver level):** drops malicious traffic at the lowest layer, extracts packet features, and forwards them to userspace for analysis.
- **Iptables (kernel network stack):** controls remaining traffic with specialized filtering rules.
- **Ipset (kernel network stack):** supports iptables with fast updates and lookups for large IP lists and IP ranges.
- **XDS — XDP Dynamic Synthesizer (Python, userspace):** analyzes traffic characteristics, stores blacklist and whitelist data in SQLite, then automatically generates and compiles XDP code and loads it directly into the Linux kernel.
- **Java monitor (userspace):** watches the system continuously, sends alerts, and activates defensive mechanisms when anomalies are detected.

Packet processing also uses batching to handle groups of packets efficiently instead of treating every packet separately. Through XDS, NetShield implements a data-driven programmable defense: attack features are analyzed and defensive XDP code is compiled just-in-time (JIT), allowing the system to adapt to previously unknown threats instead of relying on static rules.

## CipherShield — encryption, integrity, and backup {#ciphershield}

CipherShield is written entirely in Java and protects stored data through strong cryptography and automated backup:

- **AES-256-GCM:** high-speed authenticated symmetric encryption for large data workloads, aligned with NIST/ISO standards.
- **HMAC-SHA-512:** file-level integrity verification that detects and prevents truncation, tampering, or replacement of data.
- **Argon2:** memory-hard cryptographic hashing used to manage and protect keys, resistant to hardware-accelerated guessing with GPUs or ASICs.
- **Automated backup:** keeps recoverable copies so data can be restored after an incident.

## TurboBoost — automated performance optimization {#turboboost}

TurboBoost is a Java optimization engine that keeps the server stable under load by combining real-time monitoring with deep kernel and network-hardware tuning:

- **OSHI Core:** monitors CPU, RAM, and I/O in real time.
- **Kernel tuning via sysctl:** adjusts four groups — System Core, Virtual Memory, File System, and Network Stack (including TCP/IP, BBR congestion control, and security settings) — and sets the CPU governor to Performance.
- **NIC tuning at driver and hardware level:** expands ring buffers and queues; applies packet steering with RSS/RPS/XPS; manages interrupts with interrupt coalescing, IRQ affinity, and NAPI; and enables hardware offloading with GRO/LRO to raise throughput and reduce packet-processing latency.

## Control dashboard {#dashboard}

The frontend is a real-time monitoring, configuration, and analysis center built with:

- **Next.js (React, TypeScript):** modern web foundation with server-side rendering (SSR) for speed and security.
- **Tailwind CSS** for a fast, flexible, optimized interface.
- **Font Awesome** for clear visual icons and better usability.
- **WebSocket** for real-time bidirectional data exchange between client and server.
- **Axios** as the RESTful HTTP client for API requests.
- **Leaflet** to map attack sources by geographic coordinates.
- **Chart.js** to render live system metrics as dynamic charts.

## Results {#results}

Under real DDoS traffic, NetShield eliminated almost all attack traffic while legitimate traffic remained unaffected:

| Metric | Before | After |
| --- | --- | --- |
| Traffic under DDoS | 133,971 PPS | 4,068 PPS (−96.96%) |
| Bandwidth usage | 927.89 Mbps | 4.05 Mbps (−99.56%) |
| CPU usage under load | Above 90% | Stable below 15% |

Before NetShield, the server became congested with unstable connections and service interruptions; after activation, attack traffic was nearly eliminated. With NetShield and TurboBoost running together, CPU usage dropped from above 90% to a stable level below 15%. For CipherShield, encrypting and decrypting a 1 GB file took 5.82 seconds and 5.32 seconds respectively while preserving data integrity.

## Recognition {#recognition}

WangDefender won third place at VISEF 2025–2026. It is a private project and its source code is not publicly available.
