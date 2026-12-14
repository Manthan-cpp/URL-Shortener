import {createShortUrlWithoutUser} from "../services/short_url.service.js";
import {createShortUrlWithUser} from "../services/short_url.service.js";
import {getShortUrl} from "../dao/short_url.js";
import wrapAsync from "../utils/tryCatchWrapper.js";
import {BadRequestError,NotFoundError} from "../utils/errorHandler.js";

export const createShortUrl=wrapAsync(async (req,res)=>{
    const {url,slug}=req.body;
    if(!url){
        throw new BadRequestError("URL is required");
    }
    const shortUrl=await createShortUrlWithUser(url , req.user?._id , slug);
    res.send(process.env.APP_URL + shortUrl);
});
export const redirectFromShortUrl=wrapAsync(async(req,res)=>{  
    const {id}=req.params
    const url=await getShortUrl(id);
    if(!url){
        throw new NotFoundError("Short URL not found");
    }
    res.redirect(url.full_url);
});