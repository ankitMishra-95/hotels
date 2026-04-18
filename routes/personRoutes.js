const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

router.post('/', async (req, res) => {

    try {
        const data = req.body; // because we have used body parser thats why its stored in req.body because it is parsed
        const newPerson = new Person(data);
        const savedPerson = await newPerson.save();
        console.log('data saved');
        res.status(200).json(savedPerson);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: 'Internal server error'})
    }
})

router.get('/', async (req, res) => {
    try{
        const data = await Person.find();
        console.log('data succesfully Fetched');
        res.status(200).json(data)
    }
    catch{
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
        
    }
});

router.get('/:workType', async (req, res) => {
        try{
            const workType = req.params.workType;

                if(workType == "chef" || workType == "manager" || workType == "waiter") {
                    const data = await Person.find({work: workType});
                    res.status(200).json(data);
                } else {
                    res.status(404).json({error: "Invalid work type"})
                }

        } catch(err) {
            res.status(500).json({error: "Internal server error"});
            
        }

})

router.put('/:id', async (req, res) => {
    try{
        const personId = req.params.id;
        const updatedPersonData = req.body;

        const response = await Person.findByIdAndUpdate(personId, updatedPersonData, {
            new: true,
            runValidators: true,
        })

        if(!response) {
            return res.status(404).json({error: 'Person not found'})
        }

        console.log('Person data updated');
        res.status(200).json(response);
    }
    catch(err) {
        console.log(err);
        res.status(500).json({error: "Internal server error"});
    }
});

router.delete('/:id', async (req, res) => {
    try{
        const personId = req.params.id;

        const response = await Person.findByIdAndDelete(personId); 

        if(!response) {
            return res.status(404).json({error: 'Person not found'})
        }
        console.log('data deleted');
        res.status(200).json({message: "Person deleted succesfully"}) 
    } catch(err) {
         console.log(err);
        res.status(500).json({error: "Internal server error"});
    }

})



module.exports = router;
