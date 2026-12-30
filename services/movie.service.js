import {readFromJson,readFromJson, writeToJson} from '../services/file.service.js'
import { getInput } from '../app.js';


export async function getAllMovie(){
    try{
        const movies = await readFromJson();
       console.log(movies);
       
    }
    catch(err){
        console.log("movice list incorrect");
        return;
    }
}

export async function getMovieByID(){
    try{
    const id = await getInput("plaese enter movie id:")
    ValideteID(id)
    }
    catch(err){
        console.log(err.massage);  
    }
}

export async function createNewMovie(){
    const details = {
        id: await getNextID(),
        title: await getInput(""),
        genre:await getInput(""),
        year:await getInput(""),
        rating:await getInput("")
    };
    try{
        ValideteDetails(details);
        writeToJson(details);
    }
    catch(error){
        console.log(error);
    }

}

async function getNextID(){
    const movies = await readFromJson();
    return Math.max(...movies.map((movie)=>movie.id))+1;
}