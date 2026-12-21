# Technical overview

The MarmoVR technical documentation starts with the system architecture, followed by dedicated hardware and software pages.

## Overview

MarmoVR is composed of two interconnected computers.

| Computer     | Operating System | Main Responsibilities                              |
| ------------ | ---------------- | -------------------------------------------------- |
| Tracking PC  | Ubuntu Linux     | Detection, tracking, DeepLabCut, 3D reconstruction |
| Rendering PC | Windows          | Unreal Engine, nDisplay, experiment control        |

The platform is organized around five main software modules.

| Module      | Computer     | Role                                                 |
| ----------- | ------------ | ---------------------------------------------------- |
| Calibration | Tracking PC  | Camera calibration and system setup                  |
| Tracking    | Tracking PC  | Real-time detection, tracking and pose estimation    |
| Rendering   | Rendering PC | VR environment rendering with Unreal Engine          |
| Viewer      | Tracking PC  | Experiment replay, visualization and post-processing |
| Post-processing | Tracking PC | Offline processing and analysis |

---

## System Diagram

<img src="../../assets/marmovr/MarmoVR-diagram.jpg" width="100%">

## Hardware and software

<div class="grid cards doc-image-cards" markdown>

-   <img src="../../assets/marmovr/Setup%20overview.png" alt="MarmoVR apparatus" loading="lazy">

    ## [Hardware](hardware.md)

    Cave, cameras, lenses, computers, projectors and network architecture.

-   <img src="../../assets/marmovr/Tracking%20UI%20running.png" alt="MarmoVR tracking interface" loading="lazy">

    ## [Software](software/index.md)

    Calibration, tracking, rendering, viewer and post-processing modules, with source repositories.

</div>

Source repositories are listed in the [software ecosystem summary](software/index.md#software-ecosystem-summary).
