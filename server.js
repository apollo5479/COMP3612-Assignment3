import express from 'express';
import * as artistRouter from './scripts/artist-router.mjs';
import * as galleryRouter from './scripts/gallery-router.mjs';
import * as paintingRouter from './scripts/painting-router.mjs';

const app = express();

artistRouter.handleAllArtists(app);
artistRouter.handleArtistCountry(app);

galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleryCountry(app);

paintingRouter.handleAllPaintings(app);
paintingRouter.handlePaintingID(app);
paintingRouter.handlePaintingsGalleryID(app);
paintingRouter.handlePaintingsArtistID(app);
paintingRouter.handlePaintingsYearMinMax(app);
paintingRouter.handlePaintingTitleText(app);
paintingRouter.handlePaintingByColor(app);

const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log("Server running at port=" + port);
});

