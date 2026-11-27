// 1 
//the event loop is a mechanism in node.js that allows it to handle asynchronous operations without blocking the main thread.
//It checks if the Call Stack is empty and executes callbacks from the queues.

//2 
// is a library used by Node.js to handle asynchronous operations.
//It provides the Event Loop, handles file system operations, and manages a thread pool for some tasks 

//3 
//node.js uses the Event Loop and Libuv to handle asynchronous operations.
//Some operations are handled by the operating system, while others use the Libuv thread pool.
//When an operation finishes, its callback is scheduled to be executed by the Event Loop.

//4 
//Call Stack: it is where JavaScript code is executed.
//Event Queue: it stores callbacks that are waiting to be executed.
//Event Loop: it checks if the Call Stack is empty and moves callbacks from the queue to the Call Stack.


//5 
//the Thread Pool is a group of worker threads provided by Libuv.
//It is used to execute some time-consuming operations, such as file system operations and certain cryptographic tasks, without blocking the main thread.


//6 
//Blocking code stops the execution of other code until the operation finishes.
//Non-blocking code allows Node.js to continue executing other tasks while the operation is running.