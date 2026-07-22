// // import "dotenv/config";


// // //Core login is inside here 
// // const getOpenAIAPIResponse = async(message) => {
// //     const options = {
// //         method: "POST",
// //         headers: {
// //             "Content-Type": "application/json",
// //             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
// //         },
// //         body: JSON.stringify({
// //             model: "gpt-4o-mini",
// //             messages: [{
// //                 role: "user",
// //                 content: message
// //             }]
// //         })
// //     };

// //     try {
// //         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
// //         const data = await response.json();
// //         return data.choices[0].message.content; //reply
// //     } catch(err) {
// //         console.log(err);
// //     }
// // }

// // export default getOpenAIAPIResponse;


// import "dotenv/config";

// const getOpenAIAPIResponse = async (message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [
//                 {
//                     role: "user",
//                     content: message,
//                 },
//             ],
//         }),
//     };

//     const response = await fetch(
//         "https://api.openai.com/v1/chat/completions",
//         options
//     );

//     const data = await response.json();

//     console.log("OpenAI Status:", response.status);
//     console.log("OpenAI Response:", data);

//     if (!response.ok) {
//         throw new Error(data.error?.message || "OpenAI API Error");
//     }

//     return data.choices[0].message.content;
// };

// export default getOpenAIAPIResponse;



//chagpt
import "dotenv/config";

// const getOpenAIAPIResponse = async (message) => {
//     try {
//         const response = await fetch(
//             "https://api.openai.com/v1/chat/completions",
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//                 },
//                 body: JSON.stringify({
//                     model: "gpt-4o-mini",
//                     messages: [
//                         {
//                             role: "user",
//                             content: message
//                         }
//                     ]
//                 })
//             }
//         );

//         const data = await response.json();

//         console.log("OpenAI Status:", response.status);
//         console.log("OpenAI Response:", data);

//         if (!response.ok) {
//             throw new Error(data.error?.message || "OpenAI API Error");
//         }

//         return data.choices[0].message.content;

//     } catch (err) {
//         console.error("OPENAI ERROR:", err);
//         throw err;
//     }
// };

// export default getOpenAIAPIResponse;



const getOpenAIAPIResponse = async (message) => {
    return "This is a dummy AI response.";
};
export default getOpenAIAPIResponse;