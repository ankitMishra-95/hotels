const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

router.post('/', async (req, res) => {
    try{
        const data = req.body;
        const menuItem = new MenuItem(data);
        const savedMenuData = await menuItem.save();
        console.log('Menu item\'s data saved');
        res.status(200).json(savedMenuData)
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})

router.get('/', async (req, res) => {
    try{
        const data = await MenuItem.find();
        console.log('menu items fetched successfully');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
});

router.get('/:tasteType', async (req, res) => {
    const tasteType = req.params.tasteType;
    try{
        if(tasteType == 'sweet' || tasteType == 'sour' || tasteType == 'spicy') {
            const data = await MenuItem.find({taste: tasteType});
            console.log('menu items fetched successfully');
            res.status(200).json(data);
        } else {
            req.status(404).json({error: 'Taste is not available'})
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
});

router.put('/:id', async (req, res) => {
        try{
            const menuId = req.params.id;
            const updatedMenuData = req.body;

            const response = await MenuItem.findByIdAndUpdate(menuId, updatedMenuData, {
                new: true,
                runValidators: true
            })

            if(!response) {
                return res.status(404).json({error: 'Menu not found'})
            }

            console.log("Menu Updated Successfully");
            res.status(200).json({Message: 'Menu Updated'})
        }
        catch(err){
            console.log(err);
            res.status(500).json({error: 'Internal Server Error'});
        }

});

router.delete('/:id', async (req, res) => {
    try {
        const menuId = req.params.id;
        const response = await MenuItem.findByIdAndDelete(menuId);

         if(!response) {
            return res.status(404).json({error: 'Menu Item not found'})
        }

        console.log("Data Deleted");
        res.status(200).json({Message: "Menu Item deleted successfully"})
        
    }
    catch(err) {
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})

module.exports = router