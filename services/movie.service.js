import {readFromJson, updateJson, writeToJson} from '../services/file.service.js'
import { getInput } from '../app.js';
import { ValideteGenre, ValideteID, ValideteRating, ValideteTitle,validateDetails} from '../utils/validator.js';
import { error } from 'console';


export async function getAllMovie(){
    try{
        const movies = await readFromJson();
       console.log(movies);
    }
    catch(err){
        console.log("movice list incorrect");
    }
}

export async function getMovieByID(){
    try{
    const id = await getInput("plaese enter movie id:")
    ValideteID(id);
    const movies = await readFromJson();
    for(const movie of movies){
        if(movie.id==id){
            console.log(movie);
            return;
        }
    }
    console.log("movie not exsits.");
    
    }
    catch(err){
        console.log(err.message);  
    }
}

export async function createNewMovie(){
    const details = {
        id: await getNextID(),
        title: await getInput("plaese enter title:"),
        genre:await getInput("plaese enter genre:"),
        year:await getInput("plaese enter year:"),
        rating:await getInput("plaese enter rating:")
    };
    try{
        validateDetails(details);
        writeToJson(details);
    }
    catch(error){
        console.log(error.message);
    }
}

export async function deleteMovie(){
    const id = await getInput('plaese inter id:');
    try{
        ValideteID(id);
        let movies = await readFromJson();
        for(let i = 0; i<movies.length;i++){
            if(movies[i].id==id){
                movies.splice(i);
            }
        }
        updateJson(movies);
    }
        catch(error){
            console.log(error.message);
            
        }
    
}

export async function updateRate(){
    const id = await getInput("plaese");
    const newRate = await getInput("plaese");
    try{
        ValideteID(id);
        ValideteRating(newRate);
        const movice =  await readFromJson();
        for (const movie of movice){
            if(movie.id == id);
            movie.rating = Number(newRate);
        }
        updateJson(movies)
    }
        catch(erorr){
            console.log(error.message);
            
        }
    
}

export async function SearchByTitle(){
    const title = await getInput("plaese");
    const res = []
    try{
        ValideteTitle(title);
        const movies = await readFromJson();
        for(const movie of movies){
            if(movie.title.toLowerCase().includes(title.toLowerCase())){
                res.push(movie)
            }
        }
    }
    catch(error){
        console.log("erorr:");
        
    }
}



export async function sortByGenre(){
    const genre = await getInput("plaese");
    const res = []
    try{
        ValideteGenre(genre)
        const movies = await readFromJson();
        for(const movie of movies){
            if(movie.genre == genre){
                res.push(movie);
            }

        }
        if(!res){
            console.log("genre not found");
        }
        else{
            console.log(res);
            
        }
    }catch(erorr){
        console.log("erorr:");
        
    }
}

export async function showStatistics(){
    const movies = await readFromJson();
    console.log(` 
        amount: ${movies.length}
        average: ${reduced ((sum ,cur)=>(sum += cur.rating))/movies.length}
        max rating: ${Math.max(...movies.map((movie)=>movie.rating))} 
        `)
}

async function getNextID(){
    const movies = await readFromJson();
    return Math.max(...movies.map((movie)=>movie.id))+1;
}
