const Service = require("../model/service"); 

exports.createService = async (req, res) => {
  try {
    const { name,service_cost,description } = req.body;

   
    const newService = await Service.create({
      name,
      service_cost,
      description ,
    });

    res.status(201).json(newService); 
  } catch (err) {
    console.error("Error creating Service:", err); 
    res.status(500).json({ error: "Create failed" });
  }
};