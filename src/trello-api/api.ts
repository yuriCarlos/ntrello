import axios from "axios";
import 'dotenv/config';
import process from "node:process";

if (process.env.TRELLO_API_ADDRESS === null || process.env.TRELLO_API_ADDRESS == "")
    throw Error("TRELLO_API_ADDRESS is not configured");

if (process.env.TRELLO_API_KEY === null || process.env.TRELLO_API_KEY == "")
    throw Error("TRELLO_API_KEY is not configured");

if (process.env.TRELLO_TOKEN === null || process.env.TRELLO_TOKEN == "")
    throw Error("TRELLO_API_ADDRESS is not configured");

export const api = axios.create({
    baseURL: process.env.TRELLO_API_ADDRESS!
})

api.interceptors.request.use(
    (config) => {
        config.url += `?key=${process.env.TRELLO_API_KEY!}&token=${process.env.TRELLO_TOKEN}`;
        return config;
    }
)

api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const response = error.response || '';
        if (error.response?.status == 401) {
            console.log('You are not authroized. Check your token configuration or your access rights. ' + JSON.stringify(response));
        } else {
            console.log(`UNKNOWN ERROR. ${error.response?.status} - ` + JSON.stringify(response));
        }

        return Promise.reject(error);
    }
)



/**
 * ** Boards
 * List boards
 * List lists in the boards
 * Read cards in list
 * 
 * ** Cards
 * Read card content
 * Update card content
 * Add label to card content
 * 
 */