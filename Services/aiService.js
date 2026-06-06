const pool = require('../database');
const cargoService = require('./cargoService');
const vesselService = require('./vesselService');
const matchService=require('./matchService');
exports.analyzeEmail = async(emailId)=>
{
    const result = await pool.query(
        'select * from emails where id=$1',
        [emailId]
    );

    if(result.rows.length === 0)
    {
        return {
            success:false,
            message:'email not found',
            data:null
        };
    }

    const email = result.rows[0];
if(email.processed === true)
{
    return {
        success:false,
        message:'email already processed',
        data:null
    };
}
    const emailText =
        (email.subject + ' ' + email.email_body)
        .toUpperCase();
if(
    emailText.includes('MV') ||
    emailText.includes('DWT')
)
{
  console.log(email.email_body);
const vesselData =
    extractVesselData(
        email.email_body.toUpperCase()
    );

console.log(
    'Extracted Vessel Data:',
    vesselData
);

    const vessel = await vesselService.addVessel(
         vesselData.vessel_name,
    vesselData.capacity,
        vesselData.current_port,
        vesselData.available_from,
        email.id
    );

    if(vessel.success === false)
    {
        return vessel;
    }

    await pool.query(
        `update emails
         set processed=true,
             email_type='vessel'
         where id=$1`,
        [email.id]
    );

    return {
        success:true,
        message:'email analyzed and vessel created',
        data:vessel.data
    };
}
else if(
    emailText.includes('WHEAT') ||
    emailText.includes('CORN') ||
    emailText.includes('SUGAR')
)
{
    // Extract cargo data from email text
    const cargoData =
        extractCargoData(emailText);

    console.log('Extracted Cargo Data:', cargoData);

    const cargo = await cargoService.addCargo(
        cargoData.cargo_name,
    cargoData.quantity,
      cargoData.load_port,
    cargoData.discharge_port,
        cargoData.laycan_from,
        cargoData.laycan_to,
        email.id
    );

    if(cargo.success === false)
    {
        return cargo;
    }

    await pool.query(
        `update emails
         set processed=true,
             email_type='cargo'
         where id=$1`,
        [email.id]
    );

    const matches =
        await matchService.findMatchesForCargo(
            cargo.id
        );

    return {
        success:true,
        message:'email analyzed and cargo created',
        data:cargo,
        matching:matches.data
    };
}

return {
    success:false,
    message:'unknown email type',
    data:null
};

}
function extractCargoData(emailText)
{
    let cargoName = null;

    if(emailText.includes('WHEAT'))
    {
        cargoName = 'WHEAT';
    }
    else if(emailText.includes('CORN'))
    {
        cargoName = 'CORN';
    }
    else if(emailText.includes('SUGAR'))
    {
        cargoName = 'SUGAR';
    }

    let quantity = null;

    const quantityMatch =
        emailText.match(/(\d+)\s*MT/);

    if(quantityMatch)
    {
        quantity =
            parseInt(quantityMatch[1]);
    }

    let loadPort = null;

    const loadMatch =
        emailText.match(
            /LOAD\s+([A-Z]+)/i
        );

    if(loadMatch)
    {
        loadPort =
            loadMatch[1];
    }

    let dischargePort = null;

    const dischargeMatch =
        emailText.match(
            /DISCHARGE\s+([A-Z]+)/i
        );

    if(dischargeMatch)
    {
        dischargePort =
            dischargeMatch[1];
    }
let laycanFrom = null;
let laycanTo = null;

const laycanMatch =
    emailText.match(
        /LAYCAN\s+(\d{1,2})\s+([A-Z]{3})\s*-\s*(\d{1,2})\s+([A-Z]{3})/
    );

if(laycanMatch)
{
    const months =
    {
        JAN:'01',
        FEB:'02',
        MAR:'03',
        APR:'04',
        MAY:'05',
        JUN:'06',
        JUL:'07',
        AUG:'08',
        SEP:'09',
        OCT:'10',
        NOV:'11',
        DEC:'12'
    };

    const fromDay =
        laycanMatch[1].padStart(2,'0');

    const fromMonth =
        months[
            laycanMatch[2]
        ];

    const toDay =
        laycanMatch[3].padStart(2,'0');

    const toMonth =
        months[
            laycanMatch[4]
        ];

    const year = '2026';

    laycanFrom =
        `${year}-${fromMonth}-${fromDay}`;

    laycanTo =
        `${year}-${toMonth}-${toDay}`;
}
    return {
        cargo_name: cargoName,
        quantity: quantity,
        load_port: loadPort,
        discharge_port: dischargePort,
        laycan_from: laycanFrom,
    laycan_to: laycanTo
    };
}
function extractVesselData(emailBody)
{
    let vesselName = null;

    const vesselMatch =
        emailBody.match(
            /^(MV\s+[A-Z\s]+?)\s+\d+\s*DWT/
        );

    if(vesselMatch)
    {
        vesselName =
            vesselMatch[1].trim();
    }

    let capacity = null;

    const capacityMatch =
        emailBody.match(
            /(\d+)\s*DWT/
        );

    if(capacityMatch)
    {
        capacity =
            parseInt(
                capacityMatch[1]
            );
    }

    let currentPort = null;

    const portMatch =
        emailBody.match(
            /OPEN\s+([A-Z]+)/i
        );

    if(portMatch)
    {
        currentPort =
            portMatch[1].toUpperCase();
    }

    let availableFrom = null;

    const dateMatch =
        emailBody.match(
            /(\d{1,2})\s+(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)/i
        );

    if(dateMatch)
    {
        const months =
        {
            JAN:'01',
            FEB:'02',
            MAR:'03',
            APR:'04',
            MAY:'05',
            JUN:'06',
            JUL:'07',
            AUG:'08',
            SEP:'09',
            OCT:'10',
            NOV:'11',
            DEC:'12'
        };

        const day =
            dateMatch[1].padStart(2,'0');

        const month =
            months[
                dateMatch[2].toUpperCase()
            ];

        const year = '2026';

        availableFrom =
            `${year}-${month}-${day}`;
    }

    return {
        vessel_name: vesselName,
        capacity: capacity,
        current_port: currentPort,
        available_from: availableFrom
    };
}