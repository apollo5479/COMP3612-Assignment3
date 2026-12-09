import { paintings } from './data-provider.mjs';
import { jsonMessage } from './helper.mjs';

// returns all the paintings
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

// route that returns painting matchiing the specified painting id
// the example API request is /api/painting/433 
const handlePaintingID = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const id = req.params.id;
        const painting = paintings.find(painting => String(painting.paintingID) === id);

        if (painting) {
            resp.json(painting);
        } else {
            resp.json(jsonMessage(`Painting with ID ${id} was not found.`));
        }
    });
};

// route returns json with paintings matching the provided gallery id
// the example API request is /api/painting/gallery/7 
const handlePaintingsGalleryID = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = req.params.id;
        const matches = paintings.filter(painting => String(painting.gallery.galleryID) === id);

        if (matches.length > 0 ) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings with a gallery ID of ${id} were found.`));
        }
    })
};

// route returning paintings by a specific artist id
// the example API request is /api/painting/artist/106 
const handlePaintingsArtistID = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = Number(req.params.id);
        const matches = paintings.filter(painting => painting.artist.artistID === id);

        if (matches.length > 0 ) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings with an artist ID of ${id} were found.`));
        }
    });
};

// route returns all paintings where years of work within specified date range
// the example API request is /api/painting/year/1850/1900
const handlePaintingsYearMinMax = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const matches = paintings.filter(painting => painting != null && painting.yearOfWork > min && painting.yearOfWork < max);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings from ${min} to ${max}.`));
        }
    });
};

// route that returns json of paintings that contain a substring inside its title
// example API request given is /api/painting/title/self 
const handlePaintingTitleText = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(painting => painting.title.toLowerCase().includes(text));

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings with a title containing ${text}.`));
        }
    });
}

// returns paintings that have a color that matches the provided color name value
// example API request /api/painting/color/coffee%20bean 
// another example API request is /api/painting/color/NAPA
const handlePaintingByColor = (app) => {
    app.get('/api/painting/color/:name', (req, resp) => {
        const name = req.params.name.toLowerCase();
        const matches = paintings.filter(painting => {
            const colors = [];
            for (let color of painting.details.annotation.dominantColors) {
                colors.push(color.name.toLowerCase());
            }
            return colors.includes(name);
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings with ${name} were found.`));
        }
    });
}

export {
    handleAllPaintings,
    handlePaintingID,
    handlePaintingsGalleryID,
    handlePaintingsArtistID,
    handlePaintingsYearMinMax,
    handlePaintingTitleText,
    handlePaintingByColor
};
