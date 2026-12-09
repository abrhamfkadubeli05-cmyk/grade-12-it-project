const slides = [
  {
    group: "START",
    title: "Maintenance and Troubleshooting",
    lead: "Unit 5 explores how to keep computer systems dependable, solve software and network problems, and use practical maintenance tools.",
    blocks: [
      {
        h: "Learning outcomes",
        items: [
          "Practice installing and uninstalling software.",
          "Explain software troubleshooting and common software faults.",
          "Describe tools that improve or maintain computer performance.",
          "Describe network troubleshooting steps and tools.",
          "Identify network maintenance hardware tools."
        ]
      },
      {
        h: "Why this unit matters",
        p: "Preventive maintenance reduces avoidable failures, protects information, improves reliability and can save time and money. Troubleshooting is the structured process of finding a fault, identifying its cause and applying a suitable solution."
      }
    ],
    extra: "A useful distinction: maintenance is often performed before a failure (preventive) or to keep a system healthy; troubleshooting is performed when a symptom or fault needs investigation (corrective)."
  },
  {
    group: "5.1 SOFTWARE",
    title: "5.1 Installing and uninstalling software",
    youtube: "https://www.youtube.com/watch?v=FTJHHBrsUtQ",
    lead: "Software makes computers and smart devices useful for reading, communication, media editing, gaming, learning and many other tasks. Applications should be installed from trustworthy sources and removed properly when no longer needed.",
    image: "media/images/5.1.1.png",
    video: "media/videos/5.1.1.mp4",
    blocks: [
      {
        h: "Key terms",
        items: [
          "Software installation: preparing a program to run, including setting up required files and configuration.",
          "Device driver: software that controls a particular hardware device and allows the operating system to communicate with it.",
          "Plugin: an additional software component that extends the features of another program."
        ]
      },
      {
        h: "Before installation",
        items: [
          "Check that the software is compatible with the operating system and device.",
          "Check storage space, memory and hardware requirements.",
          "Use the official developer website or trusted app store.",
          "Check the publisher, permissions, reviews and license terms.",
          "Back up important files before major system changes."
        ]
      }
    ],
    extra: "Extra security practice: avoid cracked installers, unexpected email attachments and download buttons from misleading websites. Verify the publisher and scan files when appropriate. A legitimate installer should not demand unrelated personal information."
  },
  {
    group: "5.1 SOFTWARE",
    title: "Installing software on a Windows PC",
    lead: "The textbook describes installation from CD/DVD/USB media or a downloaded installer. Exact screens differ between Windows versions and programs.",
    image: "media/images/5.1.2.png",
    video: "media/videos/5.1.2.mp4",
    blocks: [
      {
        h: "Installation procedure",
        steps: [
          "Obtain the installer from a trusted source or insert the installation media.",
          "Run the setup/installer. If AutoPlay does not appear, open the drive or Downloads folder and launch the setup file.",
          "Read the installation instructions, license terms and requested permissions. Approve User Account Control only when you trust the publisher and intended action.",
          "Enter a valid product key or serial number if the licensed program requires one.",
          "Choose the installation location and optional components carefully.",
          "Wait for setup to finish and check the success message.",
          "Close the installer; restart if requested; then open the application and test it."
        ]
      },
      {
        h: "What is UAC?",
        p: "User Account Control is a Windows security feature that asks for permission before certain changes are made to the computer. Do not approve a prompt from an unknown or unexpected installer."
      }
    ],
    extra: "For a school computer, ask the teacher or administrator before installing software. Standard user accounts may not have permission to install system-wide applications."
  },
  {
    group: "5.1 SOFTWARE",
    title: "Installing apps on mobile devices",
    lead: "Mobile applications are usually installed through a store associated with the device operating system.",
    image: "media/images/5.1.3.png",
    video: "media/videos/5.1.3.mp4",
    blocks: [
      {
        h: "Typical procedure",
        steps: [
          "Open the official app store (for example, Google Play on many Android devices or Apple App Store on iPhone).",
          "Search for the exact application and check the developer name.",
          "Review the app description, permissions, ratings and update history.",
          "Tap Install/Get and authenticate if required.",
          "Wait for download and installation, then open the app.",
          "Review permissions inside the app and deny access that is not needed for its function."
        ]
      },
      {
        h: "Risks of unknown sources",
        items: [
          "Malware or spyware may steal personal information.",
          "A fake app may imitate a trusted service.",
          "An unsafe app can cause data loss, unwanted charges or device instability.",
          "Updates and support may be unavailable."
        ]
      }
    ],
    extra: "Android may allow installation from outside the Play Store, but sideloading increases risk. Only use it when necessary and when the source and file can be verified."
  },
  {
    group: "5.1 SOFTWARE",
    title: "5.1.2 Uninstalling software",
    lead: "Removing unused programs can free storage and reduce background activity. Uninstall carefully, especially on shared or managed computers.",
    image: "media/images/5.1.4.png",
    video: "media/videos/5.1.4.mp4",
    blocks: [
      {
        h: "Windows PC procedure",
        steps: [
          "Open Settings → Apps → Installed apps (or Control Panel → Programs and Features on some versions).",
          "Find and select the application you intend to remove.",
          "Choose Uninstall and confirm the action.",
          "Follow the program's uninstaller instructions; provide administrator approval only when appropriate.",
          "Restart if required and check that the application has been removed."
        ]
      },
      {
        h: "Mobile device procedure",
        items: [
          "Open Settings → Apps (menu names vary by device).",
          "Select the app and choose Uninstall, then confirm.",
          "On some phones, long-pressing an app icon also provides an Uninstall option.",
          "Some pre-installed system apps cannot be removed; they may only be disabled."
        ]
      }
    ],
    extra: "Do not uninstall drivers, security tools or unfamiliar system components just because their names are unclear. On a school or workplace device, obtain the owner's or technician's approval first."
  },
  {
    group: "5.1 SOFTWARE",
    title: "Activities 5.1 and 5.2 — classroom discussion",
    lead: "Use these activities to connect the textbook procedure to real devices and responsible computer use.",
    image: "media/images/5.1.5.png",
    video: "media/videos/5.1.5.mp4",
    blocks: [
      {
        h: "Activity 5.1",
        items: [
          "What should be checked before installing software on a computer or mobile device?",
          "Compare installation steps you have personally used. Why might they differ?",
          "Choose a useful learning application, identify its trusted source and explain its installation procedure."
        ]
      },
      {
        h: "Activity 5.2",
        items: [
          "Why might a user uninstall an application?",
          "Compare the steps you followed with the textbook steps.",
          "Why might some mobile applications not be removable?",
          "Review applications in a computer laboratory and recommend which, if any, should be removed—with the technician's approval."
        ]
      }
    ],
    extra: "Suggested answer themes: compatibility, source trust, storage, permissions, license, administrator rights, unused software, storage recovery and organizational policy."
  },
  {
    group: "5.2 SOFTWARE",
    title: "5.2 Software troubleshooting",
    lead: "Troubleshooting is a systematic approach to locating a fault and identifying its cause. Computer troubleshooting includes both hardware and software problems.",
    image: "media/images/5.2.1.png",
    video: "media/videos/5.2.1.mp4",
    blocks: [
      {
        h: "Hardware vs software troubleshooting",
        items: [
          "Hardware: identifying and fixing faults in physical devices such as a mouse, monitor, printer, modem, cable or storage device.",
          "Software: identifying and fixing problems in an operating system or application; it also includes protecting systems against malicious software such as viruses and worms."
        ]
      },
      {
        h: "A disciplined approach",
        steps: [
          "Describe the symptom precisely; record any error message.",
          "Check simple causes first, such as power, cables, volume, settings or a temporary freeze.",
          "Change one thing at a time so you can identify what fixed the problem.",
          "Use trusted diagnostics and updates.",
          "Verify that the problem is resolved and record the solution.",
          "Ask a qualified technician when the issue risks data loss, security or hardware damage."
        ]
      }
    ],
    extra: "Do not immediately reinstall Windows or format a drive. Those actions can destroy data and may not address the root cause."
  },
  {
    group: "5.2 SOFTWARE",
    title: "Common software problem: slow or frozen application",
    youtube: "https://www.youtube.com/watch?v=GllagvXXMWs",
    lead: "A single application may respond slowly or stop responding while the rest of the computer works normally.",
    image: "media/images/5.2.2.png",
    video: "media/videos/5.2.2.mp4",
    blocks: [
      {
        h: "Possible causes",
        items: [
          "A software bug or corrupted application files.",
          "Insufficient memory or CPU resources.",
          "A large file or task that takes time to process.",
          "An outdated application or incompatible plugin.",
          "A background process or malware consuming resources."
        ]
      },
      {
        h: "Possible solutions",
        steps: [
          "Wait briefly if the application may be processing a large task.",
          "Close and reopen the application; save work first if possible.",
          "Check for updates from the official application source.",
          "On Windows, open Task Manager (Ctrl + Shift + Esc), select the unresponsive application and choose End task. Unsaved work may be lost.",
          "Restart the computer if the application cannot be closed normally.",
          "If the problem repeats, check system resources, compatibility and trusted security scans."
        ]
      }
    ],
    extra: "Task Manager shows CPU, memory, disk and network usage. A process using high resources is a clue, not automatic proof that it is malicious."
  },
  {
    group: "5.2 SOFTWARE",
    title: "Computer slow, frozen, or no sound",
    lead: "When many programs are slow, investigate the whole system. When only one feature fails, isolate that feature first.",
    blocks: [
      {
        h: "Whole computer is slow or frozen",
        items: [
          "Check available storage and close unnecessary programs.",
          "Use reputable anti-malware protection and keep security definitions updated.",
          "Check whether updates or backups are running.",
          "Review startup applications and resource use.",
          "Restart if the system is unresponsive; seek help if freezes continue."
        ]
      },
      {
        h: "Sound is not working",
        steps: [
          "Check system volume, mute state and the application's own volume.",
          "Check that speakers/headphones are powered, plugged into the correct port or properly paired over Bluetooth.",
          "Select the correct audio output device in sound settings.",
          "Reconnect the device and test with another application or headset.",
          "Check audio drivers and install updates only from Windows Update or the device manufacturer."
        ]
      }
    ],
    extra: "Black screen troubleshooting: check monitor power and brightness, cable/input selection, and whether the computer is actually running. Disconnect unnecessary peripherals. Avoid opening power supplies or other hazardous hardware."
  },
  {
    group: "5.2 SOFTWARE",
    title: "Malware, data loss and safe troubleshooting",
    lead: "The textbook highlights viruses and worms as examples of malicious software. Malware can disrupt applications, damage files, slow a computer or expose private information.",
    image: "media/images/5.2.4.png",
    video: "media/videos/5.2.4.mp4",
    blocks: [
      {
        h: "Good response to suspected malware",
        steps: [
          "Stop entering passwords or sensitive information on a suspected compromised device.",
          "Disconnect from the network if there is active suspicious behavior and it is safe to do so.",
          "Run a full scan using trusted, updated security software.",
          "Install operating-system and application security updates from official sources.",
          "Restore files from a known-good backup if files were damaged; do not blindly restore suspicious files.",
          "Change important passwords from a separate trusted device and ask a technician if accounts or data may be compromised."
        ]
      },
      {
        h: "If files seem missing",
        items: [
          "Check Recycle Bin/Trash and search for the file name.",
          "Check whether you are signed into the correct user account or cloud account.",
          "Check backup and file history services.",
          "Avoid saving large amounts of new data to the affected drive if deletion or drive failure is suspected."
        ]
      }
    ],
    extra: "A virus typically attaches to a host file or program and spreads when that host is executed; a worm can self-replicate and spread across networks. Modern malware includes ransomware, spyware, trojans and more."
  },
  {
    group: "5.3 SYSTEM TOOLS",
    title: "5.3 Tools to speed up and maintain a computer",
    lead: "The textbook introduces Disk Defragmenter, Disk Cleanup and Windows Update, then discusses Check Disk, closing unwanted programs and System Restore.",
    image: "media/images/5.3.1.jpg",
    video: "media/videos/5.3.1.mp4",
    blocks: [
      {
        h: "The main tools",
        items: [
          "Disk optimization: organizes data on hard disk drives and performs appropriate optimization for solid-state drives.",
          "Disk Cleanup / Storage tools: remove selected temporary and unnecessary files to recover storage.",
          "Windows Update: installs operating-system security fixes, reliability improvements and features.",
          "Check Disk: checks a file system and disk for errors.",
          "Task Manager: helps identify and close unwanted or unresponsive programs.",
          "System Restore: can return certain system settings and files to a restore point."
        ]
      }
    ],
    extra: "Important modern note: traditional defragmentation is mainly relevant to HDDs. Windows Optimize Drives handles SSDs differently (including TRIM). Do not repeatedly force traditional defragmentation on an SSD."
  },
  {
    group: "5.3 SYSTEM TOOLS",
    title: "Disk Defragmenter / Optimize Drives",
    lead: "A hard disk drive can store parts of a file in different physical locations. This fragmentation can increase the time needed to read data on an HDD.",
    image: "media/images/5.3.2.jpg",
    video: "media/videos/5.3.2.mp4",
    blocks: [
      {
        h: "What it does",
        p: "Defragmentation reorganizes fragmented file data on a hard disk drive so related parts are stored more efficiently. This can improve access performance on some HDD systems."
      },
      {
        h: "How to use it safely",
        steps: [
          "Search Windows for Defragment and Optimize Drives.",
          "Select the drive and inspect its media type and current status.",
          "Choose Analyze if available, then Optimize when Windows recommends it.",
          "Allow the process to complete; avoid interrupting it unnecessarily."
        ]
      }
    ],
    extra: "SSD and HDD are different technologies. SSDs have no moving read head, so traditional defragmentation is not the same benefit. Use the Windows Optimize Drives tool and let Windows select the correct optimization method."
  },
  {
    group: "5.3 SYSTEM TOOLS",
    title: "Disk Cleanup and storage management",
    youtube: "https://www.youtube.com/watch?v=_wi6NP888Wg",
    lead: "Disk Cleanup removes selected temporary and unnecessary files to free storage space.",
    image: "media/images/5.3.3.jpg",
    video: "media/videos/5.3.3.mp4",
    blocks: [
      {
        h: "Typical procedure",
        steps: [
          "Search for Disk Cleanup in Windows.",
          "Choose the drive to examine, usually C:.",
          "Review the categories and estimated space to be freed.",
          "Select only files you understand; inspect Downloads carefully because it may contain personal files.",
          "Choose Clean up system files only when you understand the additional categories.",
          "Confirm deletion and allow the process to finish."
        ]
      },
      {
        h: "Other storage habits",
        items: [
          "Remove applications you no longer need, with permission.",
          "Move personal media to a trusted external drive or cloud backup.",
          "Empty temporary files only after checking what will be deleted.",
          "Keep enough free space for updates and normal system operation."
        ]
      }
    ],
    extra: "Disk Cleanup is not a substitute for a backup. Deleting files is not the same as safely archiving them."
  },
  {
    group: "5.3 SYSTEM TOOLS",
    title: "Windows Update and Check Disk",
    lead: "Updates improve security and reliability. Disk checking helps identify file-system or drive errors.",
    image: "media/images/5.3.4.jpg",
    video: "media/videos/5.3.4.mp4",
    blocks: [
      {
        h: "Windows Update",
        steps: [
          "Open Settings → Windows Update.",
          "Check for updates and review what is offered.",
          "Install updates from Microsoft and restart when requested.",
          "Check again later if a restart or additional update is pending."
        ]
      },
      {
        h: "Check Disk (CHKDSK)",
        p: "CHKDSK checks a volume's file system and can report or repair certain errors. In Windows, it can be run from an elevated Command Prompt; options vary by use case.",
        code: "chkdsk C:  /scan\n\n# A common online scan of the C: volume\n# Repair options may require administrator rights and/or a restart."
      }
    ],
    extra: "Do not run repair commands casually on a drive that may be physically failing. Back up important data first and seek technical help if the drive makes unusual noises or repeatedly disconnects."
  },
  {
    group: "5.3 SYSTEM TOOLS",
    title: "Close unwanted programs and System Restore",
    lead: "Unnecessary programs consume memory and processor time. System Restore is a recovery feature for certain system changes.",
    image: "media/images/5.3.5.jpg",
    video: "media/videos/5.3.5.mp4",
    blocks: [
      {
        h: "Close unwanted programs",
        steps: [
          "Save your work in open applications.",
          "Open Task Manager with Ctrl + Shift + Esc.",
          "Review the Processes list and resource use.",
          "Select only a program you recognize and know is safe to close.",
          "Choose End task; unsaved work in that program may be lost."
        ]
      },
      {
        h: "System Restore",
        p: "System Restore uses restore points to return certain system files, drivers, installed programs and settings to an earlier state. It is not a replacement for personal-file backups."
      }
    ],
    extra: "Create a restore point before major driver or software changes when System Protection is enabled. Review the list of affected programs before confirming a restore."
  },
  {
    group: "5.3 SYSTEM TOOLS",
    title: "Common computer problems and solutions",
    lead: "The textbook links slow computers and frozen screens with maintenance tools. Choose a solution based on the symptom and likely cause.",
    image: "media/images/5.3.6.jpg",
    video: "media/videos/5.3.6.mp4",
    blocks: [
      {
        h: "Problem → first checks",
        table: [
          [
            "Slow computer",
            "Check Task Manager, storage, startup apps and malware; close unnecessary programs."
          ],
          [
            "Frozen application",
            "Wait briefly, then End task if necessary; update or repair the app."
          ],
          [
            "Frozen screen",
            "Check whether the whole system is frozen; restart only if necessary; investigate recurring causes."
          ],
          [
            "Low disk space",
            "Review Disk Cleanup/Storage and remove only files you no longer need."
          ],
          [
            "Disk errors",
            "Back up important data, then use appropriate disk diagnostics."
          ],
          [
            "After bad update/driver",
            "Use official rollback/recovery options or System Restore when appropriate."
          ]
        ]
      }
    ],
    extra: "A symptom can have several causes. Do not assume every slow computer needs defragmentation; insufficient RAM, malware, failing storage, thermal throttling or background tasks may be responsible."
  },
  {
    group: "5.4 NETWORK",
    title: "5.4 Network troubleshooting",
    lead: "A computer network connects two or more computers or devices so they can share resources, exchange files or communicate. Connections may use cables, phone lines, radio waves, satellites or infrared links.",
    image: "media/images/5.4.1.jpg",
    video: "media/videos/5.4.1.mp4",
    blocks: [
      {
        h: "Definition",
        p: "Network troubleshooting is the set of techniques and procedures used to locate, analyze and resolve network problems and improve network performance."
      },
      {
        h: "Local vs outside network",
        items: [
          "Local network: the part you or your organization controls, such as a home router, Wi-Fi access point, switch and local cables.",
          "Outside network: infrastructure beyond your local control, such as an internet service provider's network or a remote service."
        ]
      }
    ],
    extra: "A useful first question is: does the problem affect one device, several devices on the same Wi-Fi, or many users across different networks? This helps isolate the likely fault domain."
  },
  {
    group: "5.4 NETWORK",
    title: "5.4.1 Common network problems",
    lead: "Network problems can cause slow data transmission, intermittent access or complete loss of connection.",
    image: "media/images/5.4.2.jpg",
    video: "media/videos/5.4.2.mp4",
    blocks: [
      {
        h: "Common causes",
        items: [
          "Cable problem: damaged, loose, incorrectly connected or unsuitable cable.",
          "Connectivity/port problem: a network port or interface is disabled, faulty or incorrectly configured.",
          "Out-of-range wireless: the client is too far from the access point or blocked by walls/interference.",
          "Configuration issue: incorrect IP, subnet, gateway, DNS or routing settings.",
          "Software issue: incompatible software, driver problems or version mismatch interrupts communication.",
          "Traffic overload: demand exceeds available link or device capacity."
        ]
      },
      {
        h: "Other useful checks",
        items: [
          "Router/modem power and indicator lights.",
          "Airplane mode, Wi-Fi switch and correct network name.",
          "Whether other devices can connect.",
          "Whether a particular website/service is down."
        ]
      }
    ],
    extra: "Wi-Fi interference can come from distance, walls, neighboring networks and other radio devices. A wired Ethernet test can help distinguish Wi-Fi issues from wider internet problems."
  },
  {
    group: "5.4 NETWORK",
    title: "5.4.2 Basic network troubleshooting steps",
    lead: "The textbook presents troubleshooting as a repeatable process. Work logically, test hypotheses and document the result.",
    image: "media/images/5.4.3.jpg",
    video: "media/videos/5.4.3.mp4",
    blocks: [
      {
        h: "The seven-step process",
        steps: [
          "Identify the problem: collect symptoms, affected users, error messages and recent changes.",
          "Develop a scenario: propose a likely cause based on the evidence.",
          "Test the scenario: use tools or controlled substitutions to check the theory.",
          "Plan of action: choose a safe fix and consider risks, permissions and rollback.",
          "Implement the solution: make the change, involving a network expert when required.",
          "Verify system functionality: test the original issue and check that no new problem appeared.",
          "Document the issue: record symptoms, tests, results, changes and final solution."
        ]
      }
    ],
    extra: "Do not change several network settings at once. If a test disproves your theory, revise the scenario rather than treating the test as a failure."
  },
  {
    group: "5.4 NETWORK",
    title: "Command: ipconfig",
    youtube: "https://www.youtube.com/watch?v=4weBtaz1xdg&t=52s",
    lead: "ipconfig displays Windows TCP/IP configuration, including IP address, subnet mask and default gateway.",
    image: "media/images/5.4.4.jpg",
    video: "media/videos/5.4.4.mp4",
    blocks: [
      {
        h: "Example",
        code: "ipconfig\n\nipconfig /all"
      },
      {
        h: "How to interpret",
        items: [
          "IPv4 Address: the device's IPv4 address on the network.",
          "Subnet Mask: indicates which part of the address identifies the network.",
          "Default Gateway: the router or next-hop device used to reach other networks.",
          "DNS Servers: servers used to resolve domain names."
        ]
      },
      {
        h: "Diagnostic clue",
        p: "If the address begins with 169.254, Windows may have failed to obtain an IPv4 address automatically from DHCP. Check Wi-Fi/cable connection, router DHCP and adapter configuration."
      }
    ],
    extra: "The exact output depends on the adapter, operating system and network. Do not publish screenshots containing private network details without reviewing them."
  },
  {
    group: "5.4 NETWORK",
    title: "Command: ping",
    lead: "ping sends Internet Control Message Protocol (ICMP) echo requests to a destination and reports whether replies arrive.",
    image: "media/images/5.4.5.jpg",
    video: "media/videos/5.4.5.mp4",
    blocks: [
      {
        h: "Examples",
        code: "ping 192.168.1.1\nping 8.8.8.8\nping example.com"
      },
      {
        h: "What to observe",
        items: [
          "Replies: destination responded to the test.",
          "Time: approximate round-trip time for the packet.",
          "Packet loss: percentage of requests that did not receive a reply.",
          "Request timed out: no reply arrived before the timeout; this does not always mean the host is down."
        ]
      }
    ],
    extra: "Try pinging the default gateway first, then a known public IP, then a domain name. If gateway works but public IP fails, investigate the router/ISP path. If public IP works but domain lookup fails, investigate DNS."
  },
  {
    group: "5.4 NETWORK",
    title: "Command: tracert",
    lead: "tracert attempts to show the route (hops) taken by packets toward a destination.",
    image: "media/images/5.4.6.jpg",
    video: "media/videos/5.4.6.mp4",
    blocks: [
      {
        h: "Example",
        code: "tracert example.com\ntracert 8.8.8.8"
      },
      {
        h: "How to read it",
        items: [
          "Each numbered row represents a hop along the route.",
          "The times show measured response times for probes to that hop.",
          "Asterisks can mean a router did not respond to the probe; some routers intentionally filter these messages.",
          "A route can change over time depending on network conditions."
        ]
      }
    ],
    extra: "tracert helps locate where responses stop, but it cannot always identify the exact fault. A hop that does not reply may still forward traffic normally."
  },
  {
    group: "5.4 NETWORK",
    title: "Commands: nslookup and netstat",
    lead: "These commands help investigate DNS name resolution and local network connections.",
    image: "media/images/5.4.7.jpg",
    video: "media/videos/5.4.7.mp4",
    blocks: [
      {
        h: "nslookup",
        code: "nslookup example.com\nnslookup example.com 8.8.8.8",
        p: "nslookup queries DNS to find records such as the IP address associated with a host name. It can also query a specified DNS server."
      },
      {
        h: "netstat",
        code: "netstat -an\nnetstat -ano",
        p: "netstat displays network connections, listening ports and related statistics. The -n option displays numerical addresses/ports; -o can show the owning process ID on Windows."
      }
    ],
    extra: "Use netstat output responsibly. An unfamiliar connection is not automatically malicious; interpret it with process information, endpoint context and trusted security tools."
  },
  {
    group: "5.4 NETWORK",
    title: "Other network diagnostic software",
    lead: "The textbook also names standalone applications used to inspect network status and troubleshoot issues.",
    image: "media/images/5.4.8.jpg",
    video: "media/videos/5.4.8.mp4",
    blocks: [
      {
        h: "Examples",
        items: [
          "Packet sniffer: captures packets for analysis of network traffic and protocols.",
          "Port scanner: checks which network ports respond on a host, when authorized.",
          "Protocol analyzer: examines communication according to protocol rules; packet analyzers often provide this capability.",
          "Wi-Fi analyzer: surveys wireless channels, signal strength and nearby networks."
        ]
      },
      {
        h: "Responsible use",
        p: "Use diagnostic software only on networks and devices you own or have explicit permission to test. Captured traffic may contain private information."
      }
    ],
    extra: "For classroom demonstrations, use a lab network or sample captures rather than scanning public systems or collecting other people's traffic."
  },
  {
    group: "5.5 HARDWARE",
    title: "5.5 Network maintenance hardware tools",
    youtube: "https://www.youtube.com/watch?v=Yq0OdE-g4o4&t=49s",
    lead: "Some network faults have physical causes. Hardware tools help technicians create, test, trace, terminate and inspect network cables and electrical connections.",
    image: "media/images/5.5.1.jpg",
    video: "media/videos/5.5.1.mp4",
    blocks: [
      {
        h: "Why hardware tools are needed",
        items: [
          "A cable may be damaged even when its outer covering looks normal.",
          "A connector may be attached incorrectly or have a loose contact.",
          "A technician may need to identify one cable among many.",
          "A physical connection fault can interrupt an otherwise correctly configured network."
        ]
      },
      {
        h: "Examples of tools",
        items: [
          "Crimping tool.",
          "Cable tester.",
          "Punch-down tool.",
          "Tone generator and probe.",
          "Multimeter."
        ]
      }
    ],
    extra: "Use tools according to their instructions. Never test live electrical circuits with unsuitable equipment, and ask for supervision when working in a school laboratory."
  },
  {
    group: "5.5 HARDWARE",
    title: "Cable crimper and cable tester",
    lead: "These tools are commonly used when making and checking Ethernet cables.",
    image: "media/images/5.5.2.jpg",
    video: "media/videos/5.5.2.mp4",
    blocks: [
      {
        h: "Crimping tool",
        p: "A crimping tool attaches a modular connector, such as an RJ45 plug, to the end of a network cable. The cable conductors must be arranged in the correct order before crimping."
      },
      {
        h: "Cable tester",
        p: "A cable tester checks whether cable conductors connect correctly from one end to the other. It can help identify open circuits, shorts, crossed wires or incorrect pin order."
      },
      {
        h: "Basic cable-checking process",
        steps: [
          "Prepare and strip the cable carefully without damaging the conductors.",
          "Arrange the wires according to the required wiring standard.",
          "Insert the wires fully into the connector and crimp it securely.",
          "Connect both cable ends to the tester.",
          "Read the tester indicators and correct any wiring faults."
        ]
      }
    ],
    extra: "A cable that looks properly assembled may still be wired incorrectly. Testing before installation helps prevent avoidable network faults."
  },
  {
    group: "5.5 HARDWARE",
    title: "Punch-down tool, tone probe and multimeter",
    lead: "Other tools help technicians terminate cables, trace cable routes and measure electrical values.",
    image: "media/images/5.5.3.jpg",
    video: "media/videos/5.5.3.mp4",
    blocks: [
      {
        h: "Punch-down tool",
        p: "A punch-down tool seats individual wires into insulation-displacement connectors on a patch panel or network wall jack. It also trims excess wire on some models."
      },
      {
        h: "Tone generator and probe",
        p: "A tone generator sends a signal along a cable, and a probe detects that signal. Together they help identify a particular cable among many cables."
      },
      {
        h: "Multimeter",
        p: "A multimeter measures electrical quantities such as voltage, current and resistance. It is used for electrical testing, not as a replacement for a dedicated network cable tester."
      },
      {
        h: "Safety",
        items: [
          "Use the correct tool for the task.",
          "Inspect tools and leads before use.",
          "Never measure resistance on an energized circuit.",
          "Use appropriate protective equipment and follow teacher or technician instructions."
        ]
      }
    ],
    extra: "A multimeter can help diagnose electrical problems, while a cable tester is designed to check network cable wiring. Choosing the correct instrument makes testing safer and more reliable."
  }
];

// ASSESSMENT: SIX QUESTIONS IN EACH OF FIVE QUESTION TYPES (30 TOTAL)
const assessmentData = {
  trueFalse: [
    {
      q: "Software should be downloaded from trusted sources and checked for compatibility.",
      a: true
    },
    {
      q: "A device driver allows the operating system to communicate with a hardware device.",
      a: true
    },
    {
      q: "Task Manager can show CPU and memory usage.",
      a: true
    },
    {
      q: "The ping command is mainly used to remove temporary files.",
      a: false
    },
    {
      q: "A cable tester can help identify wiring faults in a network cable.",
      a: true
    },
    {
      q: "A computer should always be formatted first when an application freezes.",
      a: false
    }
  ],
  matching: [
    {
      term: "ipconfig",
      definition: "Displays Windows IP configuration"
    },
    {
      term: "ping",
      definition: "Tests reachability and response time"
    },
    {
      term: "tracert",
      definition: "Shows the route taken toward a destination"
    },
    {
      term: "nslookup",
      definition: "Queries DNS information for a host name"
    },
    {
      term: "Disk Cleanup",
      definition: "Removes selected unnecessary files to free storage"
    },
    {
      term: "Multimeter",
      definition: "Measures voltage, current and resistance"
    }
  ],
  multipleChoice: [
    {
      q: "Which action should be taken before installing a program?",
      a: [
        "Disable all security tools",
        "Check compatibility and verify the source",
        "Delete system files",
        "Ignore the license terms"
      ],
      correct: 1
    },
    {
      q: "Which Windows tool can close an unresponsive application?",
      a: [
        "Task Manager",
        "Paint",
        "Notepad",
        "Calculator"
      ],
      correct: 0
    },
    {
      q: "Which utility checks a disk for file-system errors?",
      a: [
        "nslookup",
        "chkdsk",
        "tracert",
        "netstat"
      ],
      correct: 1
    },
    {
      q: "Which command can help test whether a host is reachable?",
      a: [
        "ping",
        "format",
        "dir",
        "copy"
      ],
      correct: 0
    },
    {
      q: "What is the purpose of a wire crimper?",
      a: [
        "Measure resistance",
        "Attach connectors to cable ends",
        "Clean a hard disk",
        "Find DNS records"
      ],
      correct: 1
    },
    {
      q: "Which tool helps trace a cable among many cables?",
      a: [
        "Tone generator and probe",
        "Disk Cleanup",
        "Restore Point",
        "Task Manager"
      ],
      correct: 0
    }
  ],
  fillBlanks: [
    {
      q: "The process of preparing a program so it can run on a computer is called ________.",
      answers: [
        "installation",
        "installing"
      ]
    },
    {
      q: "The Windows command used to display IP configuration is ________.",
      answers: [
        "ipconfig"
      ]
    },
    {
      q: "The command used to query DNS information is ________.",
      answers: [
        "nslookup"
      ]
    },
    {
      q: "A saved system state that can help recover certain system settings is a restore ________.",
      answers: [
        "point"
      ]
    },
    {
      q: "A ________ tester checks cable continuity and wiring arrangement.",
      answers: [
        "cable"
      ]
    },
    {
      q: "The process of finding the cause of a computer problem is called ________.",
      answers: [
        "troubleshooting"
      ]
    }
  ],
  shortAnswer: [
    "State two checks to make before installing software.",
    "Explain one difference between hardware and software troubleshooting.",
    "Give two possible causes of a computer running slowly.",
    "What information can the ping command help a technician check?",
    "Explain why important files should be backed up before major maintenance.",
    "Name two network maintenance hardware tools and state one use for each."
  ]
};

// Put the group-member name list at the very beginning of the presentation.
// The assessment remains at the end of the lesson.
slides.unshift({
  group: "GROUP MEMBERS",
  title: "Group members",
  lead: "Write the names of the students presenting this lesson.",
  namesPage: true
});

slides.push({
  group: "REVIEW",
  title: "Unit 5 — Professional Knowledge Assessment",
  lead: "Test your understanding of software installation, troubleshooting, system maintenance, network diagnostics and maintenance tools.",
  assessment: true
});

/* ==========================================
   GRADE 12 ICT — UNIT 5
   CORRECTED LESSON-BASED MEDIA SYSTEM
========================================== */

// Every instructional slide keeps its numbered image and original MP4 path.
// Only the selected slides below display an embedded YouTube teaching video.
// To show a local MP4 on another slide, add useLocalVideo: true to that slide.

let current = 0;
const toc = document.getElementById("toc");
const slideEl = document.getElementById("slide");

function esc(s = "") {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// LONGER EXPLANATIONS FOR EVERY SLIDE
const slideExplanations = [
  "This unit focuses on keeping computer systems dependable through maintenance and troubleshooting. You will learn how to install and remove software, solve common problems, use system tools, diagnose network faults and identify physical network tools. The main goal is to understand not only what a tool does, but when and why it should be used.",
  "Software is a set of instructions that tells a computer what tasks to perform. Installation places the program files and settings where the operating system can use them, while uninstalling removes the application through its proper removal process. Always check the source and compatibility before installing.",
  "A Windows installer guides the user through copying program files and setting options. Read each screen rather than clicking Next automatically, because optional toolbars or extra programs may be offered. User Account Control helps prevent unauthorized system changes, so approve only installers you trust.",
  "An app store acts as a distribution point where apps can be searched, installed and updated. Checking the developer name helps distinguish the genuine app from imitations. Permissions should match the app's purpose; for example, a calculator normally does not need access to contacts.",
  "Uninstalling through Settings or the program's own uninstaller removes the application more safely than deleting its folder manually. Manual deletion can leave settings, services or shared files behind. Some system apps are protected because other parts of the device depend on them.",
  "These activities ask students to apply installation and removal knowledge to real situations. Good answers should explain not only what steps to follow, but also why source trust, compatibility, permission and administrator approval matter.",
  "Troubleshooting means identifying a problem, testing possible causes and applying a solution. Hardware troubleshooting focuses on physical components; software troubleshooting focuses on programs, operating systems and settings. The process should be systematic so that the real cause is not hidden by random changes.",
  "When one program freezes, the fault may be limited to that application rather than the entire computer. A lack of memory, a software bug or a damaged file may cause the problem. Save work whenever possible, close the affected program safely and check for updates if the problem happens again.",
  "If the whole computer is slow, check system-wide causes such as too many running programs, low storage or background tasks. If sound is missing, check volume, connections and the selected output device before changing drivers. Start with simple checks because they are quick and unlikely to cause new problems.",
  "Malware is software designed to harm, disrupt, spy on or gain unauthorized access to a device. Viruses and worms are two types, but threats also include spyware and ransomware. Use trusted security software, install updates, avoid suspicious links and keep backups so that an incident is less damaging.",
  "System tools help users maintain performance and reliability. Disk Cleanup manages unnecessary files, Windows Update fixes security and reliability issues, Check Disk checks file-system problems, and Task Manager shows running processes. Choose the tool that matches the problem rather than running every tool without a reason.",
  "Fragmentation occurs when parts of files are stored in separate areas of a hard disk drive, which can make access less efficient. Defragmentation reorganizes data on an HDD. Solid-state drives work differently, so modern Windows Optimize Drives chooses an appropriate optimization method instead of treating an SSD like an HDD.",
  "Temporary files and cached data can accumulate and consume storage. Disk Cleanup lets users review categories before deleting selected files. Read the list carefully, especially Downloads and Recycle Bin, because these locations may contain files the user still needs. Freeing storage is useful, but it is not a backup.",
  "Windows Update supplies security fixes, bug fixes and feature improvements. Check Disk examines a volume for file-system errors and can sometimes repair them. Before attempting repairs on a drive that may be failing, protect important data with a backup and ask a technician for help.",
  "Task Manager helps identify applications that use too much CPU or memory, but users should close only programs they recognize. System Restore can reverse certain system changes by returning settings and system files to a restore point. It does not replace a backup of personal documents, photos or videos.",
  "Different symptoms suggest different first checks. Low storage calls for storage review; an unresponsive app may need to be closed; disk errors require data protection and diagnostics. A slow computer does not automatically need defragmentation because memory limits, malware, overheating or background tasks can also cause poor performance.",
  "Network troubleshooting applies the same logical method to communication between devices. First determine the scope: one device, one room, one network or many users. This helps distinguish a local device or cable fault from a router, service-provider or remote-service problem.",
  "Network faults may be physical, wireless, configuration-related or caused by congestion. A loose cable can interrupt a wired link, while distance and interference can weaken Wi-Fi. Comparing the affected device with another working device is a useful way to narrow down where the problem exists.",
  "The seven-step process moves from identifying symptoms to testing a likely cause, planning a safe change, implementing it, verifying the result and documenting what happened. Documentation is important because it helps another technician understand the fault and prevents repeated work.",
  "Command Prompt provides text-based tools for examining network settings and connectivity. Enter one command at a time and read the output carefully. Diagnostic commands usually provide clues rather than a complete answer, so compare their results and consider firewalls, permissions and network design.",
  "ipconfig displays the computer's network configuration. The IPv4 address identifies the device on its IP network, the subnet mask identifies the network portion, and the default gateway is commonly the router used to reach other networks. An address beginning with 169.254 can indicate that automatic address assignment failed.",
  "ping tests whether a destination responds to ICMP echo requests and reports approximate round-trip time and packet loss. Testing the local gateway first can help separate a local connection problem from an internet-path problem. Some hosts block ping, so no reply does not always mean the service is unavailable.",
  "tracert sends probes to reveal intermediate network hops toward a destination. It can help show where response times increase or where replies stop. Some routers do not answer these probes even while forwarding traffic, so asterisks must be interpreted carefully rather than treated as proof of a broken router.",
  "nslookup helps test whether DNS can translate a domain name into an IP address. netstat displays local connections and listening ports. These commands answer different questions: one examines name resolution, while the other shows network activity on the computer.",
  "Packet analyzers inspect network packets, port scanners check which ports respond, and Wi-Fi analyzers examine wireless signal and channel conditions. These tools can reveal details that basic commands cannot. They must be used only on networks where the user has permission, because traffic and device information can be private.",
  "Network maintenance also requires physical tools because software cannot fix a broken connector or damaged cable. The correct tool depends on the task: making a cable, testing its wiring, tracing its route, terminating conductors or measuring electrical values. Use tools carefully and follow laboratory safety rules.",
  "A crimper attaches a connector to a cable, while a cable tester checks whether the conductors are connected in the expected order. A cable may look correct but still contain an open wire, short or crossed pair. Testing after crimping helps detect mistakes before the cable is installed.",
  "A punch-down tool seats conductors into a patch panel or block. A tone generator and probe help identify a cable among many cables. A multimeter measures electrical quantities such as voltage, current and resistance; incorrect settings can damage equipment or injure the user, so supervision is essential.",
  "The summary connects the five sections: safe software management, systematic software troubleshooting, computer maintenance, network troubleshooting and physical network tools. Students should be able to explain what each tool does and choose the right one for a particular problem.",
  "This assessment checks understanding of the main Unit 5 concepts using five question types. Read each item carefully and apply the correct term or procedure. The objective questions are automatically marked; short answers need teacher review because they may be expressed correctly in different ways.",
  "The practical lab turns command definitions into evidence. Students should record the command, the result and what the result suggests. A good technician does not simply run commands; they interpret results, compare them with the original symptom and explain the conclusion.",
  "This slide identifies the textbook unit and separates its main coverage from supplementary explanations. Use the textbook as the core classroom reference, and treat the extra notes as clarification or modern context. The media files are stored separately in the project's media folders.",
  "Use one line for each group member's name. Check spelling before presenting or submitting the project."
];function renderBlock(block) {
  let html = `<section class="content-card"><h3>${esc(block.h || "")}</h3>`;

  if (block.p) html += `<p>${esc(block.p)}</p>`;
  if (block.items) html += `<ul>${block.items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`;
  if (block.steps) html += `<ol>${block.steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol>`;
  if (block.code) html += `<pre><code>${esc(block.code)}</code></pre>`;

  if (block.table) {
    html += `<div class="table-wrap"><table>${block.table.map((row, i) =>
      `<tr>${row.map(cell => i === 0
        ? `<th>${esc(cell)}</th>`
        : `<td>${esc(cell)}</td>`
      ).join("")}</tr>`
    ).join("")}</table></div>`;
  }

  html += `</section>`;
  return html;
}

function renderImage(path, label) {
  if (!path) return "";

  return `
    <div class="media-slot">
      <div class="slot-label">LESSON IMAGE · ${esc(label)}</div>
      <button type="button"
              class="media-open-button"
              onclick="openImageViewer('${esc(path)}')"
              aria-label="Enlarge lesson image">
        <img src="${esc(path)}"
             alt="${esc(label)}"
             class="lesson-image"
             loading="lazy">
        <span class="media-hint">Click image to enlarge</span>
      </button>
    </div>`;
}

// Convert a YouTube watch, share, Shorts, live, or embed URL into a safe embed URL.
// Add youtube: "https://www.youtube.com/watch?v=VIDEO_ID" to an individual slide.
function getYouTubeEmbedUrl(value) {
  if (!value) return "";

  const input = String(value).trim();
  let videoId = "";
  let startSeconds = 0;

  // A plain 11-character YouTube video ID is also accepted.
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    videoId = input;
  } else {
    try {
      const parsed = new URL(input);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");

      if (host === "youtu.be") {
        videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
      } else if (
        host === "youtube.com" ||
        host === "m.youtube.com" ||
        host === "youtube-nocookie.com"
      ) {
        if (parsed.pathname === "/watch") {
          videoId = parsed.searchParams.get("v") || "";
        } else {
          const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
          videoId = match ? match[1] : "";
        }
      }

      // Respect YouTube timestamps such as ?t=52s or &start=52.
      const timeValue = parsed.searchParams.get("t") || parsed.searchParams.get("start") || "0";
      const timeMatch = timeValue.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
      if (timeMatch && timeValue !== "0") {
        startSeconds = (Number(timeMatch[1] || 0) * 3600)
          + (Number(timeMatch[2] || 0) * 60)
          + Number(timeMatch[3] || 0);
      } else if (/^\d+$/.test(timeValue)) {
        startSeconds = Number(timeValue);
      }
    } catch (error) {
      return "";
    }
  }

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return "";

  const timestamp = startSeconds > 0 ? `&start=${Math.floor(startSeconds)}` : "";
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0${timestamp}`;
}

function renderVideo(path, label, youtubeUrl) {
  const embedUrl = getYouTubeEmbedUrl(youtubeUrl);

  // If a valid YouTube link is supplied, show it inside the existing lesson media card.
  // Local MP4 playback is handled only when a slide explicitly enables useLocalVideo.
  if (embedUrl) {
    return `
      <div class="media-slot">
        <div class="slot-label">YOUTUBE LESSON VIDEO · ${esc(label)}</div>
        <div class="youtube-frame-wrap">
          <iframe
            class="youtube-embed"
            src="${embedUrl}"
            title="${esc(label)} — YouTube lesson video"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen></iframe>
        </div>
        <div class="media-note">Embedded YouTube video · Internet connection required</div>
      </div>`;
  }

  if (!path) return "";

  return `
    <div class="media-slot">
      <div class="slot-label">LESSON VIDEO · ${esc(label)}</div>
      <video src="${esc(path)}"
             controls
             preload="metadata"
             class="lesson-video"
             playsinline></video>
      <button type="button"
              class="media-expand-button"
              onclick="openVideoViewer('${esc(path)}')">
        Open larger video
      </button>
    </div>`;
}

function buildMedia(s) {
  const imageMarkup = renderImage(s.image, s.title);

  // Keep videos selective: only slides with a curated YouTube URL show a player.
  // Existing local MP4 paths remain in the slide data, but a local MP4 appears
  // only when useLocalVideo: true is explicitly added to that slide.
  const videoMarkup = s.youtube
    ? renderVideo("", s.title, s.youtube)
    : (s.useLocalVideo && s.video ? renderVideo(s.video, s.title, "") : "");

  const mediaItems = [imageMarkup, videoMarkup].filter(Boolean);
  if (mediaItems.length === 0) return "";

  const gridClass = mediaItems.length === 1
    ? "media-grid media-grid-single"
    : "media-grid";

  return `
    <div class="${gridClass}">
      ${mediaItems.join("")}
    </div>`;
}

// TIMED ASSESSMENT — ONE QUESTION AT A TIME, 30 SECONDS EACH
let timedQuestionIndex = 0;
let timedQuestionSeconds = 30;
let timedQuestionInterval = null;
let timedQuestionScore = 0;
let timedQuestionAnswered = 0;
let timedQuestionLocked = false;

function getTimedQuestions() {
  const questions = [];

  assessmentData.trueFalse.forEach((q, i) => questions.push({
    type: "trueFalse",
    part: "PART A — TRUE OR FALSE",
    prompt: q.q,
    options: ["True", "False"],
   correctValue: q.a ? "0" : "1",
    answerText: q.a ? "True" : "False",
    inputName: `timed-tf-${i}`
  }));

  assessmentData.matching.forEach((q, i) => questions.push({
    type: "matching",
    part: "PART B — MATCHING",
    prompt: `Match the term “${q.term}” with its correct definition.`,
    options: assessmentData.matching.map(item => item.definition),
    correctValue: String(i),
    answerText: q.definition,
    inputName: `timed-match-${i}`
  }));

  assessmentData.multipleChoice.forEach((q, i) => questions.push({
    type: "multipleChoice",
    part: "PART C — MULTIPLE CHOICE",
    prompt: q.q,
    options: q.a,
    correctValue: String(q.correct),
    answerText: `${String.fromCharCode(65 + q.correct)}. ${q.a[q.correct]}`,
    inputName: `timed-mc-${i}`
  }));

  assessmentData.fillBlanks.forEach((q, i) => questions.push({
    type: "fillBlanks",
    part: "PART D — FILL IN THE BLANK",
    prompt: q.q,
    options: null,
    correctValue: null,
    answerText: q.answers.join(" / "),
    acceptedAnswers: q.answers,
    inputName: `timed-fill-${i}`
  }));

  return questions;
}

function buildAssessment() {
  const short = assessmentData.shortAnswer.map((q, i) => `
    <div class="assessment-question">
      <label for="short-${i}"><b>${i + 1}.</b> ${esc(q)}</label>
      <textarea id="short-${i}" rows="3" placeholder="Write your answer here"></textarea>
    </div>
  `).join("");

  const questionNavigator = `
    <nav class="assessment-question-nav" aria-label="Question navigation">
      <header><b>Question Navigator</b><span id="assessmentQuestionCount">1 / 30</span></header>
      <div class="assessment-question-grid">
        ${Array.from({ length: 30 }, (_, index) => `
          <button type="button" class="assessment-question-number${index === 0 ? " active" : ""}"
            data-question="${index + 1}" onclick="goToQuestion(${index + 1})"
            aria-label="Go to question ${index + 1}">${index + 1}</button>
        `).join("")}
      </div>
    </nav>`;

  return `
    ${questionNavigator}
    <div class="assessment-intro">
      <b>Timed Knowledge Check:</b> You will see one question at a time. Each question has 30 seconds. When time reaches zero, the correct answer appears automatically. Select Next Question to continue. There are 24 timed objective questions, followed by 6 short-answer questions for teacher review.
    </div>

    <section class="assessment-section timed-quiz-section">
      <div class="timed-quiz-topline">
        <span id="timed-part-label">PART A — TRUE OR FALSE</span>
        <span id="timed-progress-label">QUESTION 1 OF 24</span>
      </div>
      <div class="timed-timer-row">
        <div class="timed-timer-track"><span id="timed-timer-bar"></span></div>
        <strong id="timed-countdown" aria-live="polite">30s</strong>
      </div>
      <div id="timed-question-card" class="timed-question-card"></div>
      <div id="timed-feedback" class="timed-feedback" aria-live="polite"></div>
      <div class="timed-quiz-actions">
        <button id="timed-next-button" class="tool-btn blue" onclick="nextTimedQuestion()" disabled>Next Question</button>
      </div>
      <div id="timed-score" class="timed-score">Score: 0 / 24</div>
    </section>

    <section id="short-answer-section" class="assessment-section short-answer-section" hidden>
      <h3>Part E — Short Answer (Teacher Review)</h3>
      <p>Answer these six questions. They are not automatically marked because correct explanations may use different wording.</p>
      ${short}
      <div id="assessment-result" class="assessment-result" aria-live="polite"></div>
    </section>

    <p class="assessment-note">Green feedback means correct; red feedback means incorrect. The correct answer is revealed after each 30-second timer. Short answers require teacher review.</p>
  `;
}

function startTimedAssessment() {
  clearInterval(timedQuestionInterval);
  timedQuestionIndex = 0;
  timedQuestionScore = 0;
  timedQuestionAnswered = 0;
  timedQuestionLocked = false;
  renderTimedQuestion();
}

function renderTimedQuestion() {
  const questions = getTimedQuestions();
  const card = document.getElementById("timed-question-card");
  const feedback = document.getElementById("timed-feedback");
  const nextButton = document.getElementById("timed-next-button");
  const shortSection = document.getElementById("short-answer-section");
  if (!card) return;

  clearInterval(timedQuestionInterval);
  timedQuestionLocked = false;
  timedQuestionSeconds = 30;
  feedback.className = "timed-feedback";
  feedback.innerHTML = "";
  nextButton.disabled = true;
  nextButton.textContent = timedQuestionIndex === questions.length - 1 ? "Finish Timed Questions" : "Next Question";
  shortSection.hidden = true;

  const q = questions[timedQuestionIndex];
  document.getElementById("timed-part-label").textContent = q.part;
  document.getElementById("timed-progress-label").textContent = `QUESTION ${timedQuestionIndex + 1} OF ${questions.length}`;

  let answerControl = "";
  if (q.type === "trueFalse" || q.type === "multipleChoice") {
    answerControl = q.options.map((option, i) => `
      <label class="timed-choice">
        <input type="radio" name="${q.inputName}" value="${i}">
        <span>${q.type === "multipleChoice" ? `${String.fromCharCode(65 + i)}. ` : ""}${esc(option)}</span>
      </label>
    `).join("");
  } else if (q.type === "matching") {
    answerControl = `
      <select id="${q.inputName}" class="timed-select">
        <option value="">Choose a definition</option>
        ${q.options.map((option, i) => `<option value="${i}">${esc(option)}</option>`).join("")}
      </select>
    `;
  } else {
    answerControl = `<input id="${q.inputName}" class="timed-text-input" type="text" autocomplete="off" placeholder="Type your answer">`;
  }

  card.innerHTML = `
    <div class="timed-question-number">Question ${timedQuestionIndex + 1}</div>
    <h3>${esc(q.prompt)}</h3>
    <div class="timed-answer-options">${answerControl}</div>
  `;

  updateQuestionNavigator(timedQuestionIndex + 1);
  updateTimedClock();
  timedQuestionInterval = setInterval(() => {
    timedQuestionSeconds--;
    updateTimedClock();
    if (timedQuestionSeconds <= 0) revealTimedAnswer();
  }, 1000);
}

function updateTimedClock() {
  const countdown = document.getElementById("timed-countdown");
  const bar = document.getElementById("timed-timer-bar");
  if (!countdown || !bar) return;
  countdown.textContent = `${timedQuestionSeconds}s`;
  bar.style.width = `${(timedQuestionSeconds / 30) * 100}%`;
  countdown.classList.toggle("timer-low", timedQuestionSeconds <= 10);
}

function revealTimedAnswer() {
  if (timedQuestionLocked) return;
  timedQuestionLocked = true;
  clearInterval(timedQuestionInterval);

  const questions = getTimedQuestions();
  const q = questions[timedQuestionIndex];
  let entered = "";
  if (q.type === "trueFalse" || q.type === "multipleChoice") {
    const selected = document.querySelector(`input[name="${q.inputName}"]:checked`);
    entered = selected ? selected.value : "";
  } else {
    const control = document.getElementById(q.inputName);
    entered = control ? control.value.trim() : "";
  }

  let isCorrect = false;
  if (q.type === "fillBlanks") {
    const normalize = value => value.trim().toLowerCase().replace(/[.!?]/g, "").replace(/\s+/g, " ");
    isCorrect = entered !== "" && q.acceptedAnswers.some(answer => normalize(answer) === normalize(entered));
  } else {
    isCorrect = entered !== "" && entered === q.correctValue;
  }

  if (entered !== "") timedQuestionAnswered++;
  if (isCorrect) timedQuestionScore++;

  document.querySelectorAll(`#timed-question-card input, #timed-question-card select`).forEach(control => {
    control.disabled = true;
  });

  const feedback = document.getElementById("timed-feedback");
  feedback.className = `timed-feedback ${isCorrect ? "correct" : "wrong"}`;
  feedback.innerHTML = `
    <strong>${isCorrect ? "✓ Correct answer!" : "✗ Time is up — correct answer:"}</strong>
    <span>${esc(q.answerText)}</span>
  `;

  document.getElementById("timed-score").textContent = `Score: ${timedQuestionScore} / 24`;
  document.getElementById("timed-next-button").disabled = false;
}

function nextTimedQuestion() {
  if (!timedQuestionLocked) return;
  const total = getTimedQuestions().length;
  if (timedQuestionIndex < total - 1) {
    timedQuestionIndex++;
    renderTimedQuestion();
    return;
  }

  clearInterval(timedQuestionInterval);
  document.getElementById("timed-question-card").innerHTML = `
    <h3>Timed questions completed!</h3>
    <p>You answered ${timedQuestionAnswered} of 24 questions. Your score is ${timedQuestionScore}/24.</p>
  `;
  document.getElementById("timed-feedback").innerHTML = "You have finished all 24 timed questions. Continue with the short-answer section below.";
  document.getElementById("timed-next-button").disabled = true;
  document.getElementById("timed-next-button").textContent = "Completed";
  document.getElementById("timed-part-label").textContent = "PART E — SHORT ANSWER";
  document.getElementById("timed-progress-label").textContent = "QUESTION 25 OF 30";
  document.getElementById("short-answer-section").hidden = false;
  document.getElementById("short-answer-section").scrollIntoView({ behavior: "smooth", block: "start" });

  const shortSection = document.getElementById("short-answer-section");
  const shortCount = assessmentData.shortAnswer.filter((_, i) => document.getElementById(`short-${i}`).value.trim()).length;
  document.getElementById("assessment-result").innerHTML = `
    <strong>Timed objective score: ${timedQuestionScore}/24</strong><br>
    Answered objective questions: ${timedQuestionAnswered}/24<br>
    Short answers completed: ${shortCount}/6<br>
    <span>Short answers require teacher review.</span>
  `;
  updateQuestionNavigator(25);
}

// FINAL PAGE WITH EIGHT BLANK STUDENT NAME LINES

const groupNames = [
    { name: "ABRHAM FKADU", number: "ID: 3" },
    { name: "BETELEM TADIWOS", number: "ID: 13" },
    { name: "DAGIM ASEFA", number: "ID: 23" },
    { name: "EKRAM SIRAJ", number: "ID: 33" },
    { name: "GIER LUAL", number: "ID: 43" },
    { name: "LEUL MENGESHA", number: "ID: 49" },
    { name: "MIHRET GETACHEW", number: "ID: 53" },
    { name: "TAREKEGN KASA", number: "ID: 63" }
];
/* Expose the complete authored website knowledge to the embedded A+7.2 tutor.
   This includes every slide, explanation, quiz, assessment and group-member entry. */
window.APLUS_KNOWLEDGE_BASE = {
  slides: slides.map((item, index) => ({
    slideNumber: index + 1,
    group: item.group,
    title: item.title,
    lead: item.lead || "",
    explanation: item.namesPage ? slideExplanations[32] : (item.assessment ? slideExplanations[29] : slideExplanations[index - 1] || ""),
    content: item,
  })),
  assessment: assessmentData,
  groupMembers: groupNames,
  textbookReference: "Grade 12 Information Technology Student Textbook, Unit 5, printed pages 135–160."
};
function buildNamesPage() {
  const accentLengths = [37, 26, 22, 17, 12, 9, 6, 4];
  return `
    <section class="group-members-page" aria-label="Group members">
      <header class="group-members-hero">
        <div class="group-hero-people" aria-hidden="true">
          <span class="person person-back"></span>
          <span class="person person-left"></span>
          <span class="person person-right"></span>
        </div>
        <h2>GROUP MEMBERS</h2>
        <div class="group-hero-chip" aria-hidden="true">IT</div>
      </header>
      <ol class="student-name-list">
        ${groupNames.map((member, index) => `
          <li class="member-row">
            <span class="member-index">${String(index + 1).padStart(2, "0")}</span>
            <span class="member-name">${esc(member.name)}</span>
            <span class="member-id">ID: ${esc(String(member.number).replace("ID: ", ""))}</span>
            <span class="member-line" aria-hidden="true"><i style="width:${accentLengths[index]}%"></i></span>
            <span class="member-user-icon" role="img" aria-label="Group member"><i></i><b></b></span>
          </li>
        `).join("")}
      </ol>
    </section>
    <div class="group-members-footer">TEAM GRADE 12 IT <span>·</span> UNIT 5</div>
  `;
}
// BUILD EACH SLIDE

function buildSlide(s, i) {
  if (s.namesPage) return buildNamesPage();

  // The name-list page is now slide 1, so the original lesson explanations
  // are shifted by one position. Keep dedicated explanations for the
  // name-list and assessment slides so their text remains correct.
  const explanation = s.namesPage
    ? slideExplanations[32]
    : (s.assessment
      ? slideExplanations[29]
      : slideExplanations[i - 1]);

  let html = `
    <div class="section-kicker">
      ${esc(s.group)} · SLIDE ${i + 1}
    </div>

    <h2>${esc(s.title)}</h2>

    <p class="lead">${esc(s.lead || "")}</p>

    ${buildMedia(s)}

    <div class="teaching-explanation">
      <strong>SLIDE EXPLANATION</strong>
      <p>${esc(explanation || "Study the key terms and steps on this slide. Connect each idea to a real computer or network example, and explain why the recommended procedure is useful.")}</p>
    </div>
  `;

  if (s.assessment) html += buildAssessment();
  if (s.namesPage) html += buildNamesPage();

  if (s.blocks) {
    html += `
      <div class="grid">
        ${s.blocks.map(renderBlock).join("")}
      </div>`;
  }

  if (s.quiz) {
    html += s.quiz.map((q, qi) => `
      <div class="quiz">
        <p>${esc(q.q)}</p>
        ${q.a.map((a, ai) => `
          <button onclick="answer(this,${i},${qi},${ai})">
            ${String.fromCharCode(65 + ai)}. ${esc(a)}
          </button>
        `).join("")}
        <div class="answer" id="ans-${i}-${qi}"></div>
      </div>
    `).join("");
  }

  if (s.extra) {
    html += `
      <div class="callout">
        <b>EXTRA EXPLANATION</b><br>
        ${esc(s.extra)}
      </div>`;
  }

  html += `
    <div class="reference">
      Source: Grade 12 Information Technology Student Textbook,
      Unit 5, printed pages 135–160.
      Supplementary notes are labelled "Extra explanation".
    </div>`;

  return html;
}

// INITIALIZE TABLE OF CONTENTS

function init() {
  toc.innerHTML = "";

  slides.forEach((s, i) => {
    const button = document.createElement("button");
    const icon = s.namesPage ? "⌂" : (s.group.includes("5.1") ? "⇩" : s.group.includes("5.2") ? "⚙" : s.group.includes("5.3") ? "◈" : s.group.includes("5.4") ? "◎" : s.group.includes("5.5") ? "▣" : s.assessment ? "✓" : "▤");
    button.innerHTML = `<span class="nav-entry-icon" aria-hidden="true">${icon}</span><span class="nav-entry-label">${esc(s.title)}</span>`;
    button.dataset.index = i;
    button.onclick = () => go(i);
    toc.appendChild(button);
  });

  show(0);
}

// DISPLAY SLIDE

function show(i) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  const s = slides[current];

  clearInterval(timedQuestionInterval);
  slideEl.innerHTML = buildSlide(s, current);
  if (s.assessment) startTimedAssessment();

  document.querySelectorAll("#toc button").forEach((b, j) => {
    b.classList.toggle("active", j === current);
  });

  document.getElementById("topTitle").textContent = s.title;
  document.getElementById("sectionTag").textContent = s.group;

  document.getElementById("slideCount").textContent =
    `SLIDE ${current + 1} OF ${slides.length}`;

  document.getElementById("counter").textContent =
    `${current + 1} / ${slides.length}`;

  document.getElementById("progressBar").style.width =
    `${((current + 1) / slides.length) * 100}%`;

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === slides.length - 1;

  prevBtn.style.opacity = current === 0 ? 0.45 : 1;
  nextBtn.style.opacity = current === slides.length - 1 ? 0.45 : 1;

  document.querySelector(".main").scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// NAVIGATION

function go(i) {
  show(i);
}

function move(d) {
  show(current + d);
}

function updateQuestionNavigator(activeNumber) {
  document.querySelectorAll(".assessment-question-number").forEach(button => {
    const active = Number(button.dataset.question) === Number(activeNumber);
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  const label = document.getElementById("assessmentQuestionCount");
  if (label) label.textContent = `${activeNumber || 1} / 30`;
}

function goToQuestion(number) {
  const questionNumber = Math.max(1, Math.min(30, Number(number) || 1));
  const reviewIndex = slides.findIndex(item => item.assessment);
  if (reviewIndex < 0) return;

  if (current !== reviewIndex) go(reviewIndex);

  if (questionNumber <= 24) {
    timedQuestionIndex = questionNumber - 1;
    renderTimedQuestion();
    document.getElementById("timed-part-label").textContent = getTimedQuestions()[timedQuestionIndex].part;
    document.getElementById("timed-progress-label").textContent = `QUESTION ${questionNumber} OF 30`;
    document.querySelector(".timed-quiz-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    clearInterval(timedQuestionInterval);
    timedQuestionLocked = true;
    const shortIndex = questionNumber - 25;
    const shortSection = document.getElementById("short-answer-section");
    if (shortSection) shortSection.hidden = false;
    document.getElementById("timed-part-label").textContent = "PART E — SHORT ANSWER";
    document.getElementById("timed-progress-label").textContent = `QUESTION ${questionNumber} OF 30`;
    const selected = document.getElementById(`short-${shortIndex}`);
    selected?.scrollIntoView({ behavior: "smooth", block: "center" });
    selected?.focus({ preventScroll: true });
  }
  updateQuestionNavigator(questionNumber);
}
window.goToQuestion = goToQuestion;

// QUIZ ANSWERS

function answer(btn, si, qi, ai) {
  const q = slides[si].quiz[qi];
  const parent = btn.parentElement;

  parent.querySelectorAll("button").forEach((b, j) => {
    b.disabled = true;
    if (j === q.correct) b.classList.add("correct");
  });

  if (ai !== q.correct) btn.classList.add("wrong");

  document.getElementById(`ans-${si}-${qi}`).textContent =
    (ai === q.correct ? "Correct. " : "Not quite. ") + q.why;
}

// FULLSCREEN

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

// KEYBOARD NAVIGATION

document.addEventListener("keydown", e => {
  if (
    e.target.matches("input, textarea, select") ||
    e.target.isContentEditable
  ) {
    return;
  }

  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
});

// START PRESENTATION

init();
updateQuestionNavigator(1);

// IMAGE VIEWER

function openImageViewer(path) {
  let viewer = document.getElementById("imageViewer");

  if (!viewer) {
    viewer = document.createElement("div");
    viewer.id = "imageViewer";
    viewer.className = "image-viewer";

    viewer.innerHTML = `
      <button class="image-viewer-close"
              onclick="closeImageViewer()">
        &times;
      </button>
      <img id="viewerImage" src="" alt="Enlarged lesson image">
    `;

    viewer.onclick = function(event) {
      if (event.target === viewer) closeImageViewer();
    };

    document.body.appendChild(viewer);
  }

  document.getElementById("viewerImage").src = path;
  viewer.classList.add("active");
}

function closeImageViewer() {
  document.getElementById("imageViewer")?.classList.remove("active");
}

// VIDEO VIEWER

function openVideoViewer(path) {
  let viewer = document.getElementById("videoViewer");

  if (!viewer) {
    viewer = document.createElement("div");
    viewer.id = "videoViewer";
    viewer.className = "image-viewer";

    viewer.innerHTML = `
      <button class="image-viewer-close"
              onclick="closeVideoViewer()">
        &times;
      </button>
      <video id="viewerVideo"
             controls
             autoplay
             playsinline>
      </video>
    `;

    viewer.onclick = function(event) {
      if (event.target === viewer) closeVideoViewer();
    };

    document.body.appendChild(viewer);
  }

  const video = document.getElementById("viewerVideo");
  video.src = path;
  viewer.classList.add("active");
  video.play();
}

function closeVideoViewer() {
  const viewer = document.getElementById("videoViewer");
  const video = document.getElementById("viewerVideo");

  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }

  viewer?.classList.remove("active");
}