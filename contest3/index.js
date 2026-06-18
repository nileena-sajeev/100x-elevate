/*

//1. User Email Extractor
const fs = require("fs");
fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
        console.log("file not found");
        return;
    }
    let usersArray=JSON.parse(data)
    let ans=usersArray.map(user=>user.email).join("\n")
    fs.writeFile("emails.txt",ans,(err)=>{
        console.log("written successfully")
    })
})



//Q2. Student Marks Report Generator

const fs = require("fs");
fs.readFile("marks.json", "utf8", (err, data) => {
    if (err) {
        console.log("file not found");
        return;
    }
    const students=JSON.parse(data);
    let high=students[0].marks;
    let low=students[0].marks;
    let sum =0;
    for (let i=0;i<students.length;i++){
        let marks=students[i].marks;
        if (marks>high){
            high=marks;
        }
        if(marks<low){
            low=marks;
        }
        sum += marks;
    }
    let avg= sum/ students.length;
    let report ="Highest: " + high+ "\n" +"Lowest: " + low+ "\n" +"Average: " + avg;
    fs.writeFile("report.txt", report, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log("written successfully");
    });
}); 


//Q3. Notification Service Simulator

const fs = require("fs");
fs.readFile("events.txt", "utf8", (err, data) => {
    if (err) {
        console.log("file not found");
        return;
    }
    let events = data.trim().split("\n");
    let counts = {};
    events.forEach(event => {
        counts[event] = (counts[event] || 0) + 1;
    });
    let ans = Object.entries(counts)
        .map(([event, count]) => `${event}: ${count}`)
        .join("\n");
    fs.writeFile("analytics.txt", ans, (err) => {
        if (err) {
            console.log("error writing file");
            return;
        }
        console.log("written successfully");
    });
});





//Q4. Sequential File Processor

const fs = require("fs");

fs.readFile("message.txt", "utf8", (err, data) => {
    if (err) {
        console.log("file not found");
        return;
    }
    let upperText = data.toUpperCase();
    fs.writeFile("uppercase.txt", upperText, (err) => {
        if (err) {
            console.log("error writing uppercase file");
            return;
        }
        fs.readFile("uppercase.txt", "utf8", (err, content) => {
            if (err) {
                console.log("error reading uppercase file");
                return;
            }
            let wordCount = content.trim().split(/\s+/).length;
            fs.writeFile("summary.txt", `Word Count: ${wordCount}`, (err) => {
                if (err) {
                    console.log("error writing summary file");
                    return;
                }
                console.log("written successfully");
            });
        });
    });
});

*/

//Q5. User Report Generator
const fs = require("fs");
fs.readFile("students.json", "utf8", (err, studentData) => {
    if (err) {
        console.log("students file not found");
        return;
    }
    let students = JSON.parse(studentData);
    fs.readFile("mark.json", "utf8", (err, marksData) => {
        if (err) {
            console.log("marks file not found");
            return;
        }
        let marks = JSON.parse(marksData);
        let report = students.map(student => {
            let mark = marks.find(m => m.id === student.id);
            return `${student.name} - ${mark.marks}`;
        }).join("\n");
        fs.writeFile("reports.txt", report, (err) => {
            if (err) {
                console.log("error writing report");
                return;
            }
            console.log("written successfully");
        });
    });
});



