const mongoose = require("mongoose");

const Chat = require("./models/chat.js");

main()
.then((res) => {
    console.log("connection successful");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


let allChats = [
    {
      from: "Zafreen",
      to: "lala",
      msg: "ooh",
      created_at: new Date()
    },
    {
      from: "Anuu",
      to: "gian",
      msg: "tai nki",
      created_at: new Date()
    },
    {
      from: "Soro Mama",
      to: "afshin",
      msg: "i am done",
      created_at: new Date()
    },
    {
      from: "Kajol Saha",
      to: "oyon",
      msg: "oiii",
      created_at: new Date()
    },
    {
      from: "Lamia Omi",
      to: "mahin",
      msg: "ki bolos?",
      created_at: new Date()
    },
    {
      from: "Abu Talha",
      to: "anha",
      msg: "anha eidike ay",
      created_at: new Date()
    },
    {
      from: "Wasique",
      to: "naiam",
      msg: "shuno ami boli",
      created_at: new Date()
    },
    {
      from: "Anushka",
      to: "virat",
      msg: "aay kohli!",
      created_at: new Date()
    },
    {
      from: "Shohan",
      to: "sakib",
      msg: "dosttttt",
      created_at: new Date()
    }
]

Chat.insertMany(allChats);