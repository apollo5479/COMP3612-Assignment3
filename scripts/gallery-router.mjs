import { galleries } from './data-provider.mjs';
import { jsonMessage } from './helper.mjs';

// returns all the galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

// route that returns galleries from the specified country
// the example API request is /api/galleries/france
const handleGalleryCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(gallery => (gallery.GalleryCountry).toLowerCase() === country);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No galleries from ${country} were found.`));
        }
    });
};

export {
    handleAllGalleries,
    handleGalleryCountry
};
