import readline from 'readline'



const rl = readline.createInterFace({
    input: process.stdin,
    output: process.stdout
});


function getInput(quary){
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
                break;
            case '2':
                break;
            case '3':
                break;
            case '4':
                break;
            case '5':
                break;
            case '6':
                break;
            case '7':
                break;
            case '8':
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

