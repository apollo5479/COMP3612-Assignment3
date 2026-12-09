# COMP3612-Assignment3

### Assignment #3: Node API
## Overview
This repository contains an API for querying JSON datasets of artist/galleries/paintings-nested.json through Node and Express. The data is returned in JSON form.

## Technologies
- Node.js - JS runtime
- Express - Routing
- Deployed on Render (https://comp3612-assignment3-o152.onrender.com)

## API Endpoints
| Route | Description |
|---|---|
| `/api/artists` | Get all artists |
| `/api/artists/:country` | Get all artists by country |
| `/api/galleries` | Get all galleries |
| `/api/galleries/:country` | Get all galleries by country |
| `/api/paintings` | Get all paintings |
| `/api/painting/:id` | Get a single painting by ID |
| `/api/painting/gallery/:id` | Get paintings by gallery |
| `/api/painting/artist/:id` | Get all paintings by an artist |
| `/api/painting/year/:min/:max` | Get all paintings by year range |
| `/api/painting/title/:text` | Get all paintings that includes a substring within title |
| `/api/painting/color/:name` | Get all paintings that contains a specified dominant color |

## Project Structure
| File | Responsibility |
|---|---|
| server.js | Initializes Express and registers API routes |
| scripts/data-provider.mjs | Loads and exports the JSON datasets |
| scripts/artist-router.mjs | Handles artist routes |
| scripts/gallery-router.mjs | Handles gallery routes |
| scripts/painting-router.mjs | Handles painting routes |
| scripts/helper.mjs | Provides reusable JSON message helper |

## Test Links
- [/api/paintings](https://comp3612-assignment3-o152.onrender.com/api/paintings)
- [/api/painting/433](https://comp3612-assignment3-o152.onrender.com/api/painting/433)
- [/api/painting/43374534856](https://comp3612-assignment3-o152.onrender.com/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp3612-assignment3-o152.onrender.com/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp3612-assignment3-o152.onrender.com/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp3612-assignment3-o152.onrender.com/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp3612-assignment3-o152.onrender.com/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp3612-assignment3-o152.onrender.com/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://comp3612-assignment3-o152.onrender.com/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp3612-assignment3-o152.onrender.com/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp3612-assignment3-o152.onrender.com/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://comp3612-assignment3-o152.onrender.com/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://comp3612-assignment3-o152.onrender.com/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://comp3612-assignment3-o152.onrender.com/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://comp3612-assignment3-o152.onrender.com/api/artists)
- [/api/artists/Netherlands](https://comp3612-assignment3-o152.onrender.com/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp3612-assignment3-o152.onrender.com/api/artists/sdfjjsdf)
- [/api/galleries](https://comp3612-assignment3-o152.onrender.com/api/galleries)
- [/api/galleries/france](https://comp3612-assignment3-o152.onrender.com/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp3612-assignment3-o152.onrender.com/api/galleries/kcvhvxchbkcj)