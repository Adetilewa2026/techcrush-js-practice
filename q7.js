const formatName = (firstName, lastName)=>{
// to both trim and format the last name to all capital letters
const treatLast = lastName.trim().toUpperCase();

// to trim the first name and change only the first letter to caps
const trimFirst = firstName.trim();
const treatFirst = trimFirst.charAt(0).toUpperCase() + trimFirst.slice(1).toLowerCase();

//return format
return `${treatLast}, ${treatFirst}`;
};

console.log(formatName('  esther ', ' ogbu ')); 