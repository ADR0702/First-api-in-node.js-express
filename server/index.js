import express from'express';
import cors from'cors';
import {v4 as uuid} from'uuid';

const app =express();
let todos =[];

app.get( "/api/todos",
        (req, res)=>{
        res.json(todos);
        }
    );
app.listen(5000, () => console.log("App is running..."));

