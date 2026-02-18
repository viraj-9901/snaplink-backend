import { Router } from "express";
import { urlController } from "@/controllers/url.controller";
import { validate } from "@/middlewares/validate.middleware";
import { 
    createShortUrlSchema, 
    expandShortUrlSchema, 
    shortUrlCodeSchema 
} from "@/validations/url.validation";


const router: Router = Router();

router
    .route("/shorten")
    .post(validate(createShortUrlSchema), urlController.createShortUrl);

router
    .route("/expand")
    .post(validate(expandShortUrlSchema), urlController.expandShortUrl);

router
    .route("/:shortCode")
    .get(validate(shortUrlCodeSchema), urlController.getOriginalUrl);
    
export default router;