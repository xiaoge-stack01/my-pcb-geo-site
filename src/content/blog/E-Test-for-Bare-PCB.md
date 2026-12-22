---
title: "E-Test for Bare PCB"
pubDate: 2022-03-15
category: "Blogs"
tags: ["pcb", "pcbs", "pcb making", "pcb manufacturing", "pcb fabrication", "PCB test and inspection", "e-test"]
description: "How E-TEST works for inspect inside of PCB for high quality insurance."
isHot: true
---

![large amount PCB test](/images/blog/E-Test-for-Bare-PCB.webp)

The electrical test (E-Test) for bare circuit boards is performed at the end of manufacture process to verify the interconnectivity. Printed circuit boards are checked with a flying probe, or for larger series using an adapter E-Test.
The layout is analysed according to the netlist (from the Gerber data) for short circuits and interruptions.
This is enormously important, because only the E-test detects incorrect and broken conductors. Without E-test the usability of your PCB is only a game of luck!
The detected defective circuit board is rejected or marked within the panel.
E-Test is always included at PCB ShinTech! The operation is following IPC-9252 Guidelines and Requirements for electrical testing of unpopulated printed boards.
A popular misconception is that a once free of errors produced circuit board no longer needs to be tested by the E-test. However, because each production batch of a circuit board is a one-time process, the E-Test has to be conducted each time.
For PCB E-test, we require the netlist file (formed as IPC-356), which is nothing more than an ASCII text file that includes instructions for the PCB CAM software including net names, pin, and X/Y coordinates of start and end points for each net or node. We prefer to have original netlist that was generated after schematic design, since this can help to catch any errors that might occur during either PCB layout or Gerber file generation. We can quote your order in the absence of the netlist, but we do strongly recommend keeping original netlist on hand which may be quite useful during the production of printed circuit boards, particularly during E-test phase of the PCB fabrication process.
Fixture and Flying Probe are two type of E-tests common used. Which options should be applied to your boards depends upon both the design and the budget. Usually fixture is recommended for mass production.
![large amount PCB test](/images/blog/E-Test-for-Bare-PCB-02.webp)