# Methods

![Example GoPro Labs QR code, instruction string and acquisition settings](../assets/nemoreefrecord/qr-configuration-example.webp){ .doc-hero }

*Earlier QR-code example and camera settings. The current Method 2 programme adds two calibration windows before the 12 behavioural recordings. Generate deployment-specific codes with the [GoPro Labs Custom QR Code Creator](https://gopro.github.io/labs/control/custom/).*

Generate acquisition QR codes and check the recording programme here. For underwater handling, see [Field procedures](field-procedures.md). The focal species is *Amphiprion maohiensis* ([species description](https://doi.org/10.3897/zookeys.1244.141409)).

## QR-code generation and scheduling

### Current Method 2 programme

The QR code is scanned **above water**, with acceptance checked on all eight cameras. It schedules **two additional three-minute calibration recordings**, followed by **12 seven-minute behavioural recordings**. Calibration does not replace a behavioural sequence.

![Method 2 timeline: calibration at 10:00–10:03 and 10:08–10:11, followed by the first behavioural recording at 10:15–10:22](../assets/nemoreefrecord/calibration-behaviour-timeline.svg)

| Recording | Start | Stop | Role |
|---|---|---|---|
| Calibration 1 | 10:00 | 10:03 | Dedicated calibration window |
| Calibration 2 | 10:08 | 10:11 | Second dedicated calibration window |
| Behavioural recording 1 | 10:15 | 10:22 | First of the 12 behavioural windows |
| Behavioural recordings 2–12 | As specified in the deployment programme | Seven minutes after each start | Remaining behavioural windows, including the next morning after the night-time break |

The full Method 2 programme therefore contains **14 windows per camera**: **6 minutes of calibration + 84 minutes of behavioural recording = 90 minutes of programmed footage**. For eight cameras, the planned total is **12 camera-hours**, including **11.2 camera-hours of behavioural footage**. These are programmed durations, not measured campaign totals.

Divers must finish installation before the first calibration window and leave before behavioural recording starts. The [two operational workflows](field-procedures.md#3-calibration-and-programming-two-methods) describe the practical trade-offs.

### Generate and verify the QR code

1. Check the date, local time and timezone of the display device, then initialize each camera clock with [GoPro Labs Precision Time](https://gopro.github.io/labs/control/precisiontime/).
2. Select the instruction version for the deployment. For Method 2, verify both calibration windows **and all 12 behavioural windows**, including the night-time break and next-day restart.
3. Open the [GoPro Labs Custom QR Code Creator](https://gopro.github.io/labs/control/custom/), use **Reset page**, and paste the complete instruction into **Additional Commands**.
4. Check the displayed instruction string, save the QR image or shareable URL, and label it with its start time and revision. Keep a printed, water-resistant copy for field use.
5. Present it to every camera individually and confirm acceptance. Method 2 is programmed above water; Method 1 is programmed underwater after manual calibration.

Use a single instruction string without PDF line breaks. The configuration prefix retained from the field protocol is:

```text
mVr4Tp60fWd0e0bHs180Mg0oW0oD0oB0oS1oV9!B0oV0
```

Append the deployment's explicit start/stop pairs. A seven-minute window beginning at 10:15 has the form:

```text
!10:15SoDO!10:22E
```

The photo at the top and the archived 10:30 example below predate the added calibration windows; they illustrate the QR workflow, not the complete current Method 2 programme. Keep the actual camera-tested instruction with the deployment record.

??? example "Earlier 10:30 programme — historical reference"

    This earlier instruction contains 12 seven-minute acquisition windows and no scheduled calibration. It is not the current 14-window Method 2 programme.

    ```text
    mVr4Tp60fWd0e0bHs180Mg0oW0oD0oB0oS1oV9!B0oV0!10:30SoDO!10:37E!11:30SoDO!11:37E!12:30SoDO!12:37E!13:30SoDO!13:37E!14:30SoDO!14:37E!15:30SoDO!15:37E!16:30SoDO!16:37E!17:30SoDO!17:37E!06:30SoDO!06:37E!07:30SoDO!07:37E!08:30SoDO!08:37E!09:30SoDO!09:37E
    ```

## Hardware and geometry

The platform consists of two stainless-steel rings connected by support bars, with adjustable supports and camera mounts. Eight GoPro Mission 1 cameras provide complementary views of the observation volume. The demountable structure can be transported between deployments.

Camera orientation is adjusted to habitat relief during installation. Camera positions must remain fixed after calibration; movement can invalidate the relationship between the calibration and subsequent recordings.

## Camera configuration

The supplied field protocol specifies the following settings. These describe the acquisition configuration, not measured performance for every recorded file.

| Parameter | Field setting | GoPro Labs instruction |
|---|---|---|
| Camera mode | Video | `mV` |
| Resolution and aspect ratio | 4K, 4:3 | `r4T` |
| Frame rate | Nominal 60 fps | `p60` |
| Digital lens | Wide | `fW` |
| Colour depth | 8-bit | `d0` |
| Stabilization | Off | `e0` |
| Video bitrate | High | `bH` |
| Shutter setting | Minimum shutter angle of 180°, where available | `s180M` |
| GPS and wireless | Off | `g0`, `oW0` |
| LEDs | Off | `oD0` |
| Display | Minimum brightness; one-minute screen timeout | `oB0`, `oS1` |
| Audible acknowledgement | Acknowledgement in the field instruction, then muted | `oV9!B0oV0` |
| Recording schedule | Explicit start and stop times | Start/stop pairs for each window |

The field protocol also specifies 32-bit float RAW audio, 0 dB gain, limiting off and wind reduction off. Audio availability and quality should be checked in the files used for synchronization.

## Calibration and temporal alignment

The calibration target, called the “molecule” by the field team, is moved slowly through the observation volume at different positions and orientations so that it is visible to multiple cameras. Keep the calibrated geometry fixed; camera or structure movement requires reassessment before 3D reconstruction.

Clock initialization, scheduled acquisition and frame-level alignment are separate operations. Earlier development tests showed sequence-dependent inter-camera offsets. Estimate offsets for each sequence from shared audio, and inspect a common visual event when available. Use each file's actual frame rate when converting time offsets to frames.

The [Synchronization GUI](software/synchronization-gui.md) supports audio offset estimation and frame-by-frame inspection. Source code: [NemoReefRecord-GoProSync](https://github.com/ANR-BrAInVR/NemoReefRecord-GoProSync). Calibration suitability, synchronization and reconstruction accuracy must be checked before quantitative analysis.

## Site selection

Students survey anemone habitats before the research team assesses candidate sites for scientific relevance, fish-group observations, camera coverage and installation feasibility. Only selected candidates become study sites. [First results](first-results.md) presents named sites and available survey information; GPS coordinates are withheld.

## Development archive

Earlier battery, field-of-view, scheduling and synchronization experiments are retained in the [Development archive](tests/index.md). They document development history rather than the current field procedure.
