import { artists } from './data-provider.mjs';
import { jsonMessage } from './helper.mjs';

// route that returns all the artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// route that returns the artists from the specified country
// example API request is /api/artists/Netherlands
const handleArtistCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(artist => (artist.Nationality.toLowerCase() === country));

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists from ${country} were found.`));
        }
    });
};

export {
    handleAllArtists,
    handleArtistCountry
};

