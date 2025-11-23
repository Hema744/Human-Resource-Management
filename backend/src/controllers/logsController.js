const {Log} = require('../models');

module.exports = {
    list:async(req, res) => {
        const orgId = req.user.organisationId;
        const logs = await Log.findAll({where:{organisationId:orgId}, order: [['timestamp', 'DESC']], limit:200});
        res.json(logs);
    }
}