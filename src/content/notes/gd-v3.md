---
title: GD v3
project: 4d-plugin-gd-v3
description: Process images with the GD graphics library.
---

The plugin keeps images in GD's internal GD2 format and exposes the usual GD operations to 4D.

## Convert a picture

```4d
status:=imagefrompicture(image;format)
```

`format` is one of `IMG_PNG`, `IMG_BMP`, `IMG_GIF`, `IMG_JPEG`, `IMG_TIFF`, `IMG_WBMP` or `IMG_WEBP`. The converted image is returned in `status.image`; success is reported in `status.success`.

## Convert back to a picture

```4d
status:=imagetopicture(image;format{;options})
```

Options include `quality` for JPEG and `saveAlpha` for PNG.

## Read and write pixels

```4d
color:=imagegetpixel(image;x;y)
status:=imagesetpixel(image;x;y;color{;options})
```
