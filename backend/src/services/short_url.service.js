import {generateNanoid} from "../utils/helper.js";
import { saveShortUrl } from "../dao/short_url.js";
// import urlSchema from "../models/short_url.model.js";

export const createShortUrlWithoutUser = async (url) => {
    const shorturl=generateNanoid(7);
    await saveShortUrl(shorturl, url);
    return shorturl;
};
export const createShortUrlWithUser = async (url, userId, slug = null) => {
    const shorturl= slug || generateNanoid(7);
    await saveShortUrl(shorturl, url, userId);
    return shorturl;
};