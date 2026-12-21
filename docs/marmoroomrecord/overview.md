# Technical overview

## Platform overview

<p align="center">
  <img
    src="../../assets/marmoroomrecord/marmoroomrecord_schematics.png"
    width="100%"
    alt="Overview of the MarmoRoomRecord indoor multi-camera platform"
  >
</p>

<p align="center">
  <em>
    Multi-camera system installed in the indoor living room of a captive marmoset group.
  </em>
</p>

Eight synchronized Basler cameras observe the room simultaneously from complementary viewpoints. The cameras stream over Gigabit Ethernet to a central PoE+ switch, while a dedicated acquisition computer receives the aggregated traffic through a 10 Gigabit Ethernet connection and records the video streams locally.


---

## Experimental site

The system is installed at the **Mediterranean Primate Research Center (MPRC)** on the **CNRS Joseph Aiguier campus in Marseille, France**.

The recording room provides a large, enriched environment in which marmosets can move and interact as a social group, allowing behavioural data to be collected under substantially more naturalistic conditions than in conventional experimental cages.

### Related resources

- [The marmoset as a model for neuroscience](https://lejournal.cnrs.fr/nos-blogs/focus-sciences/le-marmouset-petit-genie-des-neurosciences){ target="_blank" }
- [MarmoBrain: building a new animal model](https://lejournal.cnrs.fr/nos-blogs/focus-sciences/marmobrain-ou-le-long-chemin-vers-la-construction-dun-modele-animal){ target="_blank" }

---

## Animal identification

Individuals can be recognised using complementary visual cues:

- coloured bead collars;
- distinctive physical features;
- shaved tail sections following a four-segment binary code.

These visual identifiers are intended to facilitate manual annotation and the development and validation of automatic individual tracking methods.

## Hardware and software

See [Hardware](hardware.md) for the camera, network and validation details, and [Software](software.md) for the operator workflow.
