import readline from 'readline';
import { getAllMovie,getMovieByID,createNewMovie,deleteMovie,updateRate,SearchByTitle,sortByGenre,showStatistics} from './services/movie.service.js';


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


export function getInput(quary){
    return new Promise(resolve=>rl.question(quary,resolve))
}

async function menuHandler(){
    const desplay = `============================== 
                        Movie Collection Manager
                     ============================== 
                        1. Show all movies 
                        2. Show by id 
                        3 Create new movie 
                        4. Delete movie 
                        5. Update rate 
                        6 Search by name 
                        7. Sort by genre 
                        8. Show statistics 
                        9. Exit 
                        `;
    let userChoice = "";
    while(userChoice!='9'){
        userChoice = await getInput(desplay);
        switch(userChoice){
            case '1':
                await getAllMovie();
                break;
            case '2':
                await getMovieByID();
                break;
            case '3':
                await createNewMovie();
                break;
            case '4':
                await deleteMovie();
                break;
            case '5':
                await updateRate();
                break;
            case '6':
                await SearchByTitle();
                break;
            case '7':
                await sortByGenre();
                break;
            case '8':
                await showStatistics()
                break;
            case '9':
                break
            default:
                console.log("erorr plaese enter number (1-9)");
                break;
        }
        
    }
    rl.close();
}

menuHandler();