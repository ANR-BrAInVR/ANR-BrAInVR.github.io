# Technical overview

## Overview

NemoVR is composed of two interconnected computers.

| Computer     | Operating System | Main Responsibilities                             |
| ------------ | ---------------- | ------------------------------------------------- |
| Tracking PC  | Ubuntu Linux     | Detection, tracking and behavioral analysis       |
| Rendering PC | Windows          | Unreal Engine, experiment control and visualization |

The platform is organized around four main software modules.

| Module      | Computer     | Role                                                  |
| ----------- | ------------ | ----------------------------------------------------- |
| Calibration | Tracking PC  | Camera calibration and system setup                   |
| Tracking    | Tracking PC  | Real-time fish detection and tracking                 |
| Rendering   | Rendering PC | VR environment rendering with Unreal Engine           |
| Viewer      | Rendering PC | Experiment replay, visualization and post-processing  |

## System diagram

A system diagram is not yet available.

## Hardware and software

<div class="grid cards doc-image-cards" markdown>

-   <img src="../../assets/nemovr/hardware.jpg" alt="NemoVR hardware" loading="lazy">

    ## [Hardware](hardware.md)

    Experimental setup, cameras, computers and acquisition hardware.

-   <img src="../../assets/nemovr/software.jpg" alt="NemoVR software" loading="lazy">

    ## [Software](software/index.md)

    Available software modules and viewer documentation.

</div>

## Software Modules

| Module         | Computer     | Repository | Documentation                             |
| -------------- | ------------ | ---------- |-------------------------------------------|
| 🎯 Calibration | Tracking PC  | Coming soon | Coming soon                               |
| 🐟 Tracking    | Tracking PC  | Coming soon | Coming soon                               |
| 🧊 Rendering   | Rendering PC | Coming soon | Coming soon                               |
| 🖥️ Viewer     | Rendering PC | [GitHub](https://github.com/ANR-BrAInVR/NemoVR-Viewer){ target="_blank" rel="noopener" } | [Documentation](software/viewer/index.md) |
