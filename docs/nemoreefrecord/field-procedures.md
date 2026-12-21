# Field procedures

This page summarizes the current field workflow. Exact site locations, access details and deployment-specific records are maintained in the private campaign documentation.

## Recording in the field

The platform uses a rigid underwater structure carrying eight cameras around an observation volume. Calibration is recorded either manually before programming the schedule underwater, or during the first sequence of a schedule loaded above water. The cameras then acquire the remaining scheduled sequences autonomously. The structure is recovered after the deployment and the recordings are copied, checked and backed up before processing.

Field deployments are underway. Recording completeness, calibration suitability and temporal alignment are evaluated separately; acquisition alone does not establish that a sequence is ready for quantitative 3D analysis.

## 1. Prepare the equipment

1. Check that every camera battery is fully charged and confirm available SD-card capacity on the camera display.
2. Initialize the camera clocks using [GoPro Labs Precision Time](https://gopro.github.io/labs/control/precisiontime/).
3. Choose the calibration method and generate the corresponding schedule QR code using [Methods — QR-code generation](methods.md#qr-code-generation-and-scheduling). With Method 2, scan it above water and check acceptance on every camera before immersion; with Method 1, retain it for scanning after manual underwater calibration.
4. Check camera identification, housings, mounts, fasteners and the structure.
5. Prepare the calibration target, printed backup QR codes, transport containers, handling nets and attachment equipment.

Use the deployment-specific schedule recorded in the campaign log. Earlier development scripts are not the current operational instructions.

## 2. Install the system

Attach and secure the cameras, then position the structure around the selected observation area. Adjust the feet to obtain a stable configuration and check the levels. Orient the cameras to obtain complementary coverage of the target habitat, adapting the views to the local relief.

Tighten the camera mounts before calibration. Once calibration begins, avoid moving the structure or individual cameras. The field team adapts handling and staffing to the conditions and its established diving procedures.

## 3. Calibration and programming: two methods

### Method 1 — manual calibration, then underwater programming

1. After positioning the structure and cameras, manually press the record button on **each GoPro** to start a calibration recording.
2. Move the calibration target (the field team's “molecule”) slowly through the shared recording volume, with different positions and orientations so that it is visible to all cameras. The original protocol specifies at least three minutes of calibration.
3. Manually stop the recording on every camera.
4. Present the schedule QR code to each camera, selecting the prepared version appropriate to the next planned start time, for example 09:00 or 10:00.
5. Confirm that each camera has accepted the QR code, then leave the observation area before behavioural recording begins.

This method allows calibration to follow the divers' actual arrival and installation time. Its practical drawbacks are the difficulty of operating GoPro buttons underwater and the risk that reflections prevent a camera from reading the QR code. Scanning the code is not sufficient unless acceptance is confirmed on every camera.

### Method 2 — program above water, calibrate in the first sequence

1. Before immersion, present the complete schedule QR code to every camera **above water** and verify acceptance on all cameras.
2. Install and orient the system in time for the first scheduled recording.
3. Wait for that sequence to start automatically, then move the calibration target through the shared volume for the calibration recording.
4. Allow the programmed stop to end that sequence; leave the observation area before the following behavioural window.
5. Let the remaining programmed recordings run without underwater reprogramming or manual start/stop operations.

This method makes QR acceptance easier to verify and avoids losing scheduled acquisitions because the code was unreadable underwater. The trade-off is a fixed calibration time: divers must complete installation and be ready before the first window. If that first window is used for calibration, label it accordingly rather than counting it as undisturbed behavioural footage.

### Geometry and timing references

For either method, keep the calibrated geometry fixed. Operating buttons or presenting a QR code after calibration must not displace a camera or the structure. If movement occurs, record it and reassess or repeat the calibration before using the affected footage for 3D reconstruction.

The original field protocol includes three impacts on the metal structure as a potential shared acoustic reference during calibration. Their detectability must be checked in the recordings; a marker recorded during calibration does not by itself establish alignment for later sequences.

## 4. Run scheduled acquisition

The field protocol uses **12 seven-minute recordings**, at hourly intervals with a night-time break. With Method 1, the manual calibration recording is separate. With Method 2, the first scheduled sequence is used for calibration unless a separate calibration window has been explicitly added to the instruction.

Retain the exact instruction version and actual calibration sequence in the deployment record. Check the resulting files after recovery rather than inferring successful acquisition from the programmed schedule alone.

## 5. Recover or redeploy

Recover the cameras and structure using the field team's established handling procedure. Record visible movement, loose mounts and any other changes that may affect the recordings or calibration.

When moving to another study site, replace batteries and load the next schedule before installation. Repeat positioning and calibration for the new configuration.

## 6. Rinse and inspect

Rinse the equipment in fresh water. The supplied protocol specifies a ten-minute fresh-water soak for the cameras and removable attachment equipment, followed by drying and inspection. Check fasteners and fittings before storage or reuse, and maintain the structure and attachment equipment as required.

## 7. Copy, verify and back up

1. Remove the SD cards and batteries, and recharge the batteries.
2. Create the deployment folder and copy each camera's original files into its camera-specific subfolder.
3. Check file counts, durations, readability and expected recording windows. Note missing or truncated recordings.
4. Copy the complete deployment to the designated network storage as a second copy.
5. Verify both copies before deleting files from the cards. Recheck available capacity after clearing the cards.
6. Complete the private campaign log with acquisition problems, calibration changes and observations.

Public examples use neutral identifiers such as `DEPLOYMENT_001/CAM1/`. Original site-bearing folder names and storage locations remain internal.

## Quality-control handover

Before analysis, establish recording completeness, the common multi-camera interval, calibration suitability and temporal alignment. Keep the original videos and calibration recordings alongside the acquisition log. Store derived files separately.

Technical settings and processing principles are described in [Methods](methods.md).
