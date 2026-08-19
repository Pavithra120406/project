console.log("hello world");
//asynchronous function
const fetechusers = async() => {
  const response =await fetch("https://jsonplaceholder.typicode.com/users");
  const data=await response.json();
  console.log("Response :::",response);
};

//javascript visualizer 9000(for practices javascript code).
//jsv9000.app











