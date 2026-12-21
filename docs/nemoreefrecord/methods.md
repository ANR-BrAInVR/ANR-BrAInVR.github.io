# Methods

![Example GoPro Labs QR code, instruction string and acquisition settings](../assets/nemoreefrecord/qr-configuration-example.webp){ .doc-hero }

*Example from the field protocol: a QR code with its instruction string and camera settings. Generate deployment-specific QR codes with the [GoPro Labs Custom QR Code Creator](https://gopro.github.io/labs/control/custom/).*

This page describes the acquisition system and the processing principles used by NemoReefRecord. It separates the current field protocol from earlier development experiments.

The focal species is *Amphiprion maohiensis*, the Polynesian anemonefish (Polynesian clownfish). Taxonomic reference: [O’Donnell, Beldade, Johns & Bernardi (2025), species description](https://doi.org/10.3897/zookeys.1244.141409).

## QR-code generation and scheduling

GoPro Labs QR codes carry both the camera configuration and the acquisition instructions. The workflow is: **choose the calibration method → define the complete schedule → generate the QR code → verify that each camera has accepted it**.

### 1. Initialize the camera clocks

Before programming a deployment, check the date, local time and timezone of the device used to display the time code, then present [GoPro Labs Precision Time](https://gopro.github.io/labs/control/precisiontime/) to each camera.

Clock initialization, scheduled start times and inter-camera alignment are separate operations. Matching schedules do not establish that the cameras expose corresponding frames simultaneously.

### 2. Choose the calibration method and schedule

Two workflows are used in the field:

| Workflow | Calibration | When the schedule QR is scanned | Main practical constraint |
|---|---|---|---|
| **Method 1 — manual calibration** | Start and stop each camera manually underwater, moving the calibration target through the shared recording volume | Underwater, after calibration, using the version for the next planned start time | Buttons are difficult to operate underwater; reflections can prevent QR recognition |
| **Method 2 — preprogrammed acquisition** | Use the first scheduled recording for calibration | Above water, before immersion, with acceptance checked on all cameras | Divers must be ready for the fixed calibration window |

Method 2 removes the need to scan a QR code underwater and reduces the risk of losing acquisitions because a camera never accepted its schedule. It requires the dive and installation to be timed around the first programmed recording.

Prepare the required start-time variants before departure, for example a **09:00-start** version and a **10:00-start** version. The complete sequence of start and stop times must be reviewed for each variant, including the night-time break and next-day restart; changing only the first start time is insufficient.

The field protocol uses **12 scheduled recordings of 7 minutes**, separated by hourly intervals and a night-time break. If Method 2 uses the first of those 12 windows for calibration, **11 windows remain for behavioural recording**. A separate calibration window followed by 12 behavioural windows is a different schedule and must be programmed explicitly.

### 3. Prepare the instruction string

The original field protocol provides this configuration prefix:

```text
mVr4Tp60fWd0e0bHs180Mg0oW0oD0oB0oS1oV9!B0oV0
```

| Instruction | Setting described in the field protocol |
|---|---|
| `mV` | Video mode |
| `r4T` | 4K, 4:3 |
| `p60` | Nominal 60 fps |
| `fW` | Wide lens |
| `d0` | 8-bit colour |
| `e0` | Stabilization off |
| `bH` | High bitrate |
| `s180M` | Minimum shutter-angle setting of 180°, where available |
| `g0` | GPS off |
| `oW0` | Wireless off |
| `oD0` | LEDs off |
| `oB0` | Display brightness at minimum |
| `oS1` | Screen timeout after 1 minute |
| `oV9!B0oV0` | Audible acknowledgement in the protocol, followed by muted beeps |

Append each acquisition window as an explicit start/stop pair. For example, the original protocol uses the following pair for a seven-minute window:

```text
!10:30SoDO!10:37E
```

The start/stop times define the recording window. The embedded `oDO` is retained from the original field instruction. This configuration string does not replace checking the audio settings in [Camera configuration](#camera-configuration) on the cameras.

### 4. Generate the QR code

1. Open the [GoPro Labs Custom QR Code Creator](https://gopro.github.io/labs/control/custom/).
2. Start from a clean form using **Reset page**, so previous selections do not add unintended instructions.
3. Paste the complete configuration and schedule string into **Additional Commands**, as specified in the original field protocol.
4. Check the displayed instruction string and its start/stop times against the intended deployment schedule.
5. Save the generated image using **Copy Image to Clipboard**, or retain its shareable URL with **Copy URL to Clipboard**.
6. Label the saved version with its start time, schedule revision and calibration method. Prepare a printed, water-resistant copy for field use.

Keep the instruction as a single string without line breaks introduced by copying from a PDF. The illustrative image at the top of this page is an example, not a universal deployment schedule.

### Example preserved from the original field protocol

The supplied protocol includes a **10:30-start example**, with eight afternoon windows and four windows the following morning. It is shown here to document how the full instruction is assembled; the current deployment may instead use a different start-time version.

| Period | Programmed starts | Duration |
|---|---|---|
| Day 1 | 10:30, 11:30, 12:30, 13:30, 14:30, 15:30, 16:30, 17:30 | 7 minutes each |
| Overnight | No programmed recordings | Night-time break |
| Day 2 | 06:30, 07:30, 08:30, 09:30 | 7 minutes each |

```text
mVr4Tp60fWd0e0bHs180Mg0oW0oD0oB0oS1oV9!B0oV0!10:30SoDO!10:37E!11:30SoDO!11:37E!12:30SoDO!12:37E!13:30SoDO!13:37E!14:30SoDO!14:37E!15:30SoDO!15:37E!16:30SoDO!16:37E!17:30SoDO!17:37E!06:30SoDO!06:37E!07:30SoDO!07:37E!08:30SoDO!08:37E!09:30SoDO!09:37E
```

These 12 windows represent **84 minutes of scheduled recording per camera**, or **11.2 camera-hours** across eight cameras if all windows are completed. The division between calibration and behavioural footage depends on the selected workflow.

### 5. Confirm acceptance on every camera

Present the generated QR code to each camera individually and check its acknowledgement before moving on to the next camera. Keep the final instruction string, QR image and calibration method with the private deployment record.

For Method 1, this check takes place underwater after manual calibration. For Method 2, complete it above water before immersion. Programming all cameras above water avoids relying on QR readability through reflections during the dive.

The operational steps for both methods are described in [Field procedures](field-procedures.md#3-calibration-and-programming-two-methods).

## Hardware and geometry

The platform consists of two stainless-steel rings connected by support bars, with adjustable supports and camera mounts. Eight GoPro Mission 1 cameras provide complementary views of the observation volume. The demountable structure can be transported between deployments.

Camera orientation is adjusted to habitat relief during installation. Camera positions must remain fixed after calibration; movement can invalidate the relationship between the calibration and subsequent recordings.

## Camera configuration

The supplied field protocol specifies the following settings. These describe the acquisition configuration, not measured performance for every recorded file.

| Parameter | Field setting |
|---|---|
| Resolution and aspect ratio | 4K, 4:3 |
| Frame rate | Nominal 60 fps |
| Digital lens | Wide |
| Colour depth | 8-bit |
| Stabilization | Off |
| Video bitrate | High |
| Shutter setting | 180° minimum shutter-angle setting in the field instruction |
| GPS and wireless | Off |
| Display | Minimum brightness; automatic screen timeout |
| Recording schedule | Explicit start and stop times for each acquisition window |

The field protocol also specifies 32-bit float RAW audio, 0 dB gain, limiting off and wind reduction off. Audio availability and quality should be checked in the files used for synchronization.

## Temporal alignment

Precision Time is used to initialize the camera clocks before deployment. Earlier development experiments showed sequence-dependent inter-camera offsets, so a single fixed correction must not be assumed valid for the whole deployment.

The synchronization workflow estimates offsets independently for each acquisition sequence from shared audio, then uses a common visual event for inspection or refinement when one is available. Natural underwater audio may not provide an unambiguous correlation peak in every sequence.

Use the actual frame rate reported by each file when converting time offsets to frames. A nominal 60 fps setting may be represented as approximately 59.94 fps in the recording metadata.

The [Synchronization GUI](software/synchronization-gui.md) provides audio offset estimation and frame-by-frame inspection. Its development examples do not constitute validation of every field sequence. Sequence-level synchronization and the generation of validated synchronized outputs remain distinct processing steps.

Source code: [NemoReefRecord-GoProSync](https://github.com/ANR-BrAInVR/NemoReefRecord-GoProSync).

## Spatial calibration

A dedicated calibration target is recorded at multiple positions and orientations throughout the observation volume after installation. Calibration recordings are retained with the original videos.

Calibration is required to relate the camera views for 3D reconstruction. The acquisition of a calibration sequence does not by itself demonstrate reconstruction accuracy. Calibration suitability and reconstruction error must be evaluated before reporting quantitative trajectories.

## Data organization and quality control

Retain original camera files, calibration recordings, instruction versions and acquisition notes. Keep derived synchronization and reconstruction outputs separate from the originals.

| Check | Purpose |
|---|---|
| File integrity and duration | Identify unreadable, missing or truncated recordings |
| Camera coverage and common interval | Establish which views overlap in time and space |
| Geometry and calibration | Identify camera movement and unsuitable calibration recordings |
| Temporal alignment | Estimate and verify sequence-specific camera offsets |
| Reconstruction quality | Establish whether derived 3D measurements meet the analysis requirements |

Data volume depends on the configuration and acquired footage. Current campaign totals should be calculated from the files; storage estimates from earlier test cycles are not campaign measurements.

## Site selection and public reporting

Field surveys conducted by students identify potential recording sites containing host sea anemones and clownfish. These candidate sites are then assessed for their scientific relevance and suitability for multi-camera recording, including habitat configuration, camera coverage and deployment conditions. Only selected candidates are retained as study sites.

This reconnaissance is an integral part of the project: identifying an anemone does not automatically make its location suitable for recording. Habitat geometry, the observed fish group and the feasibility of positioning a stable camera structure all inform the assessment.

Precise study-site locations and identifying field records are not included in this public documentation.

Public images and clips use neutral identifiers and are checked separately from the private field archive.

## Development archive

Earlier battery, field-of-view, scheduling and synchronization experiments are retained in the [Development archive](tests/index.md). They document the development history and are not the current field procedure.
