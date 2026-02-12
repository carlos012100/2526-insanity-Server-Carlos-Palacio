import mongoose from 'mongoose'

const { Schema } = mongoose

export const warriorSchema = new Schema({
    name: String,
    strength: Number,
    gold: Number,
    weapon: weaponSchema
})

const weaponSchema = new Schema({
    name: String,
    type: String,
    quality: Number,
    minStrength: Number,
    cost: Number,
    durability: Number
})
