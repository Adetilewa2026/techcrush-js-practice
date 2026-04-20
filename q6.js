const myProfile = {
    name: "Adetilewa",
    age: 28,
    country: "South Africa",
    hobby: "singing"
};

const displayProfile =(person)=>{
    const description = `${person.name} is ${person.age}years old, lives in ${person.country}, and likes ${person.hobby}.`;
    console.log(description);
};
displayProfile(myProfile);