let carArray = []; // initializing an empty array
let nextId = 1; // starting with id as 1

function addOne(model, color, age) { // object properties to add
    if(!model || !color || !age) {  // if these are not initialized 
        return false;
    }

    const newCar = { // creating a new propertie/item in the array
        id: nextId++, // always generates a new id for any car added
        model,
        color,
        age
    };

    carArray.push(newCar); // adding the values to the array
    return newCar; // returns the added car object

}

function getAll() {  // retrieves /gets /reads all the cars
    return carArray;
}

function findById(id) {
    const numericId = Number(id);
    const car = carArray.find(item => item.id === numericId);
    return car || false; // another way to say if there is no car then return false, otherwise return the car object/item

}

function updateOneById(id, updatedData) {
    const car = findById(id);
    if (car) {
        // update properties only if they are provided in updateData
        if(updatedData.model) car.model = updatedData.model;
        if(updatedData.color) car.color = updatedData.color;
        if(updatedData.age) car.age = updatedData.age;
        return car;
    } 
    return false; // returns false if the car with the id is not found/available
} 

function deleteOneById(id) {
    const car = findById(id);
    if(car) {
        const initialLength = carArray.length;
        // filters out the car with the matching id and ignores all the others
        carArray = carArray.filter(car => car.id !== Number(id));
        return carArray.length < initialLength; // returns true 
        // if the array length decreesed === successful deletation
    }
}

if (require.main === module) {
    // add cars
    let result = addOne('Corolla', 'Red', 3);
    console.log(result);
    result = addOne('Civic', 'Blue', 2);
    console.log(result);

    console.log('getAll called:', getAll());

    console.log('findById called:', findById(3));
    
    console.log('updatedOneById called:', updateOneById(1, {age:4, color: 'purple'}));
    console.log('findById called after item updated:', findById(1));

    console.log('deleteOneById called:', deleteOneById(1));
    console.log('findById called after item deleted:', findById(1));
}

Car = { // exporting all the functions we want to make them usable in other modules
    getAll,
    addOne,
    findById,
    updateOneById,
    deleteOneById
};

module.exports = Car;