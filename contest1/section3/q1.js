const fs = require("fs");
fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
    const users = JSON.parse(data);
    let emails = "";
    for (let i = 0; i < users.length; i++) {
        emails += users[i].email + "\n";
    }
    fs.writeFile("emails.txt", emails, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log("Emails saved");
    });
});