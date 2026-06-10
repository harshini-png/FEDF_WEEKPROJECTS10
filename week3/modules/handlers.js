import { addItem } from './utils.js';

import { renderTable } from './ui.js';

import { createCounter } from './counter.js';

let facultyList = [];

const getId = createCounter();

/* Read Image */

const readImage = file =>

    new Promise(res => {

        const reader = new FileReader();

        reader.onload = () => res(reader.result);

        reader.readAsDataURL(file);
    });

/* Add Student */

export const addFaculty = async () => {

    const name = document.getElementById("name").value;

    const empid = document.getElementById("empid").value;

    const dept = document.getElementById("dept").value;

    const desig = document.getElementById("desig").value;

    const file = document.getElementById("photo").files[0];

    const photo = file ? await readImage(file) : "";

    const newObj = {

        id: getId(),

        name,

        empid,

        dept,

        desig,

        photo
    };

    facultyList = addItem(facultyList, newObj);

    renderTable(facultyList);
};

/* Download ID Card */

window.downloadCard = (i) => {

    const f = facultyList[i];

    const win = window.open("", "", "width=400,height=600");

    win.document.write(`

    <html>

    <head>

    <style>

    body {

        font-family: Arial;

        text-align:center;

        background:#141e30;

        color:white;
    }

    .id-card {

        width:320px;

        height:500px;

        border:2px solid white;

        border-radius:10px;

        padding:10px;

        background:
        linear-gradient(180deg,#00bcd4,#1e3c72);

        color:white;
    }

    .header {

        display:flex;

        justify-content:center;

        align-items:center;

        gap:10px;
    }

    .photo-box {

        width:105px;

        height:135px;

        margin:10px auto;

        overflow:hidden;

        border:2px solid white;
    }

    .photo-box img {

        width:100%;

        height:100%;

        object-fit:cover;
    }

    .name {

        font-weight:bold;

        color:#fff;

        font-size:18px;
    }

    .footer {

        font-size:12px;

        margin-top:15px;
    }

    </style>

    </head>

    <body>

    <div class="id-card">

        <div class="header">

           <center>

           <img src="KLlogo.png"
                width="200"
                height="50">

           <br>

           </center>

        </div>

        <p>Student ID Card</p>

        <div class="photo-box">

            <img src="${f.photo}">

        </div>

        <div class="name">

            ${f.name}

        </div>

        <p>Roll No: ${f.empid}</p>

        <p>Year: ${f.desig}</p>

        <p>${f.dept}</p>

        <div class="footer">

            Bowrampet, Hyderabad,
            Telangana - 500043

            <br>

            Ph: 040-23542127

        </div>

    </div>

    </body>

    </html>

    `);

    win.print();
};