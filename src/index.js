
import express from 'express'
import bodyParser from 'body-parser'
import mongoose from 'mongoose'
import { warriors } from '../data/warriors.js'
import { weapons } from '../data/weapons.js'
import cron from 'node-cron';

const mongodbRoute = 'mongodb+srv://carlospalacio_db_user:EbfnEvd7wfYIr1Lb@serverinsanity.ltpzmmb.mongodb.net/'

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());


async function start() {

    function CreateWarriors() {

        const warriorsData = warriors
        let warriorsCreated = []

        for (let i = 0; i < warriorsData.length; i++) {
            console.log("")

            warriorsCreated.push(warriorsData[i])
            warriorsCreated[i].weapons = null
        }
        return warriorsCreated

    }
    let warriorsCreated = CreateWarriors()


    function AssignWeapons() {
        for (let i = 0; i < warriorsCreated.length; i++) {
            for (let j = 0; j < weapons.length; j++) {

                let position = Math.floor(Math.random() * weapons.length)

                let weaponSelect = weapons[position]

                if (warriorsCreated[i].strength > weaponSelect.minStrength) {

                    const positionToDelete = position

                    warriorsCreated[i].weapons = weaponSelect
                    console.log(warriorsCreated[i])
                    weapons.splice(positionToDelete, 1)
                    --j
                }
                else {
                    warriorsCreated[i].weapons = null;
                }
                break;
            }
        }
    }
    AssignWeapons()
    console.log("new character", warriorsCreated)


    cron.schedule('* * * * *', () => {

        let gameDate = {
            month: 1,
            day: 30,
            time: 1
        }
        function advanceDay(date) {
            date.day++
            if (date.day > 30) {
                date.month++,
                    date.day = 1
            }
            if (date.time > 24) {
                date.day++,
                    date.time = 1
            }
            if (date.month > 12) {
                date.month = 1
            }
            console.log(date)

            return date
        }

        console.log('scheduleTraining');
        gameDate = advanceDay(gameDate)

    });

    function WelcomeMsg() {

        console.log("WELCOME TO THE TRAININ GROUNDS")
        console.log("----------------------------------------")
        console.log("")
        console.log("")

        for (let i = 0; i < warriorsCreated.length; i++) {

            console.log("")

            if (!warriorsCreated[i].weapons) {
                console.log(warriorsCreated[i].name, "has no valid weapons to wield")
            }
            else {
                console.log(warriorsCreated[i].name, "has selected the weapon", warriorsCreated[i].weapons.name)

            }
            console.log("")

        }

    }

    WelcomeMsg()

    try {
        await mongoose.connect(mongodbRoute);
        app.listen(PORT, () => {
            console.log("server is listeninig on this port")
        });
        console.log("connetion on mongo")
    }
    catch (error) {
        console.log('error to connect to mongo')
    }
}
start();
