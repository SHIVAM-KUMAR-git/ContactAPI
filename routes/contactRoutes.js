import express from 'express';
import { getContact, save, getContactById, UpdateById, DeleteById } from '../controller/contactController.js';
import {isAuthenticate} from '../middlewares/Auth.js'
const router = express.Router();

router.post("/save", isAuthenticate, save);
router.get("/:id", getContactById);
router.get("/getAllContact", getContact);
router.put("/:id", UpdateById);
router.delete("/:id", DeleteById);
export const contactRoutes = router;