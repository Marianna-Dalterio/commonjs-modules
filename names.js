function name(firstName, lastName) {
    const fullName = {
        firstName,
        lastName
    }
    return fullName;
}

//ESPORTAZIONE CON CJS module.exports = function
// module.exports = name;

//ESPORTAZIONE CON ESM
export default name; 
