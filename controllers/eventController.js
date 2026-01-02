const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

const createEvent = async (req,res) => {
    try {
        
        const db = getDB()
        const eventData = {
            type : "event",
            uid : 18,
            name : req.body.name,
            tagline : req.body.tagline,
            schedule : req.body.schedule,
            desciption : req.body.desciption,
            moderator : req.body.moderator,
            category : req.body.category,
            sub_category : req.body.sub_category,
            rigor_rank : parseInt(req.body.rigor_rank),
            image : req.file ? req.file.path : null,
            attendees : []
        };

        const result = await db.collection('events').insertOne(eventData);
        console.log(result.insertedId);
        res.status(201).json({ id : result.insertedId})
    } catch (error) {

        res.status(500).json({ error : 'Server Error'})
    }
}

const getEvents = async (req,res) => {
    try {
        const db = getDB()
        const { id, type, limit, page} = req.query;
        if (id) {
            if (!ObjectId.isValid(id)) {
                return res.status(400).json({ message: "Event not found" });
            }
            const event = await db.collection('events').findOne({_id: new ObjectId(id)});
            if (!event) return res.status(404).json({ message : "Event nhi milla"})
                return res.json(event)
            }
        
        if (type === 'latest') {
            const eventLimit = parseInt(limit) || 5;
            const eventPage = parseInt(page) || 1;

            // Pagiantion Logic : Skip = (page - 1) * limit

            const skip = (eventPage -1) * eventLimit;

            const events = await db.collection('events')
            .find({})
            .sort({ schedule : -1 })
            .skip(skip)
            .limit(eventLimit)
            .toArray()

            return res.json(events)
        }
        res.status(400).json({ message: "Invalid query parameters" });
    } catch (error) {
        res.status(500).json({ error : 'Server Error'})
    }
} 

const updateEvent = async (req,res) => {
    try {
        const db = getDB();
        const { id } = req.params;

        const updateData = {}

        Object.keys(req.body).forEach((key) => {
            if (req.body[key] != undefined && req.body[key] != ""  ) {
                updateData[key] = key === 'rigor_rank' ? parseInt(req.body[key] ): req.body[key]
            }
        })

        if (req.file) {
            updateData.images = req.file.path;
        }

        const result = await db.collection('events').updateOne(
            {_id : new ObjectId(id)},
            {$set : updateData}
        )

        if (result.matchedCount === 0) return res.status(404).json({ message: "Event not found" });

        res.json({ message: "Event updated successfully" })
    } catch (error) {
        res.status(500).json({ error : 'Server Error'})
    }
}

const deleteEvent = async (req,res) => {
    try {
        const db = getDB()
        const { id } = req.params;
        const result = await db.collection('events').deleteOne({ _id : new ObjectId(id)})

        if (result.deletedCount === 0) return res.status(404).json({ message: "Event not found !!" });

        res.json({ message : 'Event deleted successfully'})
    } catch (error) {
        
    }
}

module.exports = { createEvent, getEvents, updateEvent, deleteEvent }