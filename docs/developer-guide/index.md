# Developer Guide

This section contains technical guides shared across multiple BrAInVR software projects.

## Python environments

- Installing Anaconda
- Creating DeepLabCut environments
- DLC3 and DLC-live3 installation
- TensorFlow and PyTorch environments

## DeepLabCut

- Network training
- Dataset management
- Model evaluation

## Model export

- TensorFlow export
- PyTorch export
- DLC-live deployment

## Shared interface components

All projects use `stylesheets/extra.css` and `javascripts/extra.js`. Keep reusable presentation and interactions in these shared files rather than adding project-specific CSS or JavaScript.

For image cards, use the standard Material markup with the shared class:

```html
<div class="grid cards doc-image-cards" markdown>

-   <img src="IMAGE_URL" alt="Description of the image" loading="lazy">

    ## [Page title](page.md)

    A short description of the page.

</div>
```

The shared stylesheet defines consistent image height and cropping for all projects.

For thumbnail carousels, reuse the `.doc-carousel` markup on the [NemoReefRecord First results](../nemoreefrecord/first-results.md) page. Each instance has its own controls and rotation state. Use `data-doc-prev`, `data-doc-next` and `data-doc-toggle` on the controls, `.doc-carousel-track` for the scrollable container and `.doc-slide` for each photograph. Keep labels and alternative text descriptive and in English.

Raw HTML image URLs are resolved relative to the rendered page URL. With the default directory URLs, a nested page such as `/nemoreefrecord/first-results/` needs `../../assets/` to reach the site's asset directory. Markdown links are handled by MkDocs.
