import { readFile } from 'fs/promises';

const encoding = 'utf8';

// reads a JSON file from the data folder, returns parsed data as object
async function readJsonFile(filename) {
    const jsonPath = new URL('../data/' + filename, import.meta.url);

    try {
        const jsonData = await readFile(jsonPath, encoding);
        return JSON.parse(jsonData);
    } catch (err) {
        console.log(`Error reading ${filename}`);
        throw err;
    }
}

const artists = await readJsonFile('artists.json');
const galleries = await readJsonFile('galleries.json');
const paintings = await readJsonFile('paintings-nested.json');

// export them to other modules
export {
    artists,
    galleries,
    paintings
};



