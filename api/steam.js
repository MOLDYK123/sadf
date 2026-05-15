export default async function handler(req, res) {
    const { method } = req.query;
    const API_KEY = '67D64BC5C1B100AEBBA07382F43B36DF';
    const STEAM_ID = '1284969219';
    
    let url;
    switch(method) {
        case 'summary':
            url = `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${API_KEY}&steamids=${STEAM_ID}`;
            break;
        case 'games':
            url = `https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v2/?key=${API_KEY}&steamid=${STEAM_ID}&format=json`;
            break;
        case 'level':
            url = `https://api.steampowered.com/IPlayerService/GetSteamLevel/v1/?key=${API_KEY}&steamid=${STEAM_ID}`;
            break;
        default:
            return res.status(400).json({ error: 'Unknown method' });
    }
    
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
}