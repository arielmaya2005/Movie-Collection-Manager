export function ValideteID(id){
    if(id < 0){
        throw new Error("")
    }
    return id;
}
export function ValideteTitle(title){
    if(!title){
        throw new Error("error:")
    }
}
export function ValideteGenre(genre){
    if(!genre){
        throw new Error("error")
    }
    
}

export function ValideteYear(year){
    if(year <=1900){
        throw new Error("")
    }
    if(Date.now() < Date.UTC(year)){
        throw new Error("")
    }
}
export function ValideteRating(rating){
    if(rating < 0 || rating > 10){
        throw new Error("")
    }
    
}
export function validateDetails(details){
    ValideteID(details.id);
    ValideteTitle(details.title);
    ValideteGenre(details.genre);
    ValideteYear(details.year);
    ValideteRating(details.rating);
}
